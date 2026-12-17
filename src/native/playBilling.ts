/*
 * Google Play Billing inside the Android app (Capacitor, com.aibyteconsult.trading).
 * The app loads this website; Capacitor puts its native bridge into the page, so
 * @capgo/native-purchases talks to Google Play from here.
 *
 * Flow: the Play sheet takes the payment -> we send the purchase token with the cabinet
 * session to n8n [50 TRADER] Google Play Billing -> it asks Google's Play Developer API,
 * gives signal access and acknowledges the purchase. Only then a one-time pass is
 * consumed here, so it can be bought again later. Nothing is granted on the client.
 * Website payments (Revolut, Telegram) are never shown in the app: Play policy.
 */
import { Capacitor } from "@capacitor/core";

export const PLAY_BILLING_URL = "https://n8n.aibyteconsult.com/webhook/nics-play-billing";
export const PLAY_SUBSCRIPTION_ID = "nics_monthly";
export const PLAY_BASE_PLAN_ID = "monthly";
export const PLAY_PASSES = [
  { id: "nics_pass_7d", days: 7 },
  { id: "nics_pass_30d", days: 30 },
  { id: "nics_pass_90d", days: 90 },
] as const;
const PASS_IDS: string[] = PLAY_PASSES.map((p) => p.id);

export const isPlayBillingApp = (): boolean =>
  Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";

const plugin = async () => {
  const m = await import("@capgo/native-purchases");
  return { NP: m.NativePurchases, TYPE: m.PURCHASE_TYPE };
};

export interface PlayOffer {
  productId: string;
  price: string;
  /** Subscription only: first-period price when Google says this user can still get the offer. */
  introPrice?: string;
  offerToken?: string;
}

export interface PlayCatalog {
  subscription: PlayOffer | null;
  passes: PlayOffer[];
}

export const loadPlayCatalog = async (): Promise<PlayCatalog | null> => {
  if (!isPlayBillingApp()) return null;
  try {
    const { NP, TYPE } = await plugin();
    const { isBillingSupported } = await NP.isBillingSupported();
    if (!isBillingSupported) return null;
    const [subs, inapp] = await Promise.all([
      NP.getProducts({ productIdentifiers: [PLAY_SUBSCRIPTION_ID], productType: TYPE.SUBS }),
      NP.getProducts({ productIdentifiers: PASS_IDS, productType: TYPE.INAPP }),
    ]);
    const plans = subs.products.filter((p) => p.identifier === PLAY_BASE_PLAN_ID);
    // An entry with an offerId is the €1.99 first-week offer, listed only while the user is eligible.
    const sub = plans.find((p) => p.offerId) ?? plans[0];
    const intro = sub?.introductoryPrice;
    return {
      subscription: sub
        ? { productId: PLAY_SUBSCRIPTION_ID, price: sub.priceString, introPrice: sub.offerId ? intro?.priceString : undefined, offerToken: sub.offerToken }
        : null,
      passes: PLAY_PASSES.flatMap((pass) => {
        const p = inapp.products.find((x) => x.identifier === pass.id);
        return p ? [{ productId: pass.id, price: p.priceString, offerToken: p.offerToken }] : [];
      }),
    };
  } catch {
    return null;
  }
};

export type ClaimResult =
  | { ok: true; active: boolean; expiresAt: string | null }
  | { ok: false; code: string };

const callServer = async (body: Record<string, unknown>): Promise<ClaimResult> => {
  try {
    const res = await fetch(PLAY_BILLING_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify(body),
    });
    const json = (await res.json().catch(() => null)) as
      | { ok?: boolean; code?: string; active?: boolean; expiresAt?: string | null }
      | null;
    if (json?.ok) return { ok: true, active: !!json.active, expiresAt: json.expiresAt ?? null };
    return { ok: false, code: json?.code ?? "TRY_AGAIN_LATER" };
  } catch {
    return { ok: false, code: "TRY_AGAIN_LATER" };
  }
};

/** Before the Play sheet opens: is this cabinet account able to hold access (Telegram linked)? */
export const checkPlayAccount = (session: string) => callServer({ action: "check", session });

const claim = (session: string, productId: string, purchaseToken: string) =>
  callServer({ action: "claim", session, productId, purchaseToken });

const consumeIfPass = async (productId: string, token: string) => {
  if (!PASS_IDS.includes(productId)) return;
  try {
    const { NP } = await plugin();
    await NP.consumePurchase({ purchaseToken: token });
  } catch {
    // Not consumed now: access is already given, and the next restore tries the consume again.
  }
};

export type BuyResult = ClaimResult | { ok: false; code: "CANCELLED" };

export const buyOnPlay = async (session: string, offer: PlayOffer): Promise<BuyResult> => {
  try {
    const { NP, TYPE } = await plugin();
    const isSub = offer.productId === PLAY_SUBSCRIPTION_ID;
    const t = await NP.purchaseProduct({
      productIdentifier: offer.productId,
      productType: isSub ? TYPE.SUBS : TYPE.INAPP,
      ...(isSub ? { planIdentifier: PLAY_BASE_PLAN_ID } : {}),
      ...(offer.offerToken ? { offerToken: offer.offerToken } : {}),
      isConsumable: false,
      autoAcknowledgePurchases: false,
    });
    const token = t.purchaseToken;
    if (!token) return { ok: false, code: "TRY_AGAIN_LATER" };
    const result = await claim(session, offer.productId, token);
    if (result.ok) await consumeIfPass(offer.productId, token);
    return result;
  } catch (e) {
    const msg = String((e as { message?: string })?.message ?? e).toLowerCase();
    return /cancel/.test(msg) ? { ok: false, code: "CANCELLED" } : { ok: false, code: "TRY_AGAIN_LATER" };
  }
};

/**
 * On opening the subscription page: hand every Play purchase on this device to the server
 * (it is idempotent per token). This covers a purchase whose claim was lost on the way and
 * moves a renewed subscription's end date forward.
 */
export const restorePlayPurchases = async (session: string): Promise<ClaimResult | null> => {
  if (!isPlayBillingApp()) return null;
  try {
    const { NP, TYPE } = await plugin();
    const [subs, inapp] = await Promise.all([
      NP.getPurchases({ productType: TYPE.SUBS }),
      NP.getPurchases({ productType: TYPE.INAPP }),
    ]);
    let last: ClaimResult | null = null;
    for (const p of [...subs.purchases, ...inapp.purchases]) {
      if (!p.purchaseToken) continue;
      const r = await claim(session, p.productIdentifier, p.purchaseToken);
      if (r.ok) await consumeIfPass(p.productIdentifier, p.purchaseToken);
      last = r.ok || !last ? r : last;
    }
    return last;
  } catch {
    return null;
  }
};
