import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  buyOnPlay,
  checkPlayAccount,
  loadPlayCatalog,
  restorePlayPurchases,
  type BuyResult,
  type PlayCatalog,
  type PlayOffer,
} from "@/native/playBilling";

/*
 * Cabinet → Subscription inside the Android app (Capacitor): Google Play purchases.
 * Prices come from Google Play in the user's own currency. Access is given by the
 * server after Google confirms the payment; this card only shows the result.
 */

type Lang = "ru" | "bg" | "es" | "en";
const T: Record<Lang, Record<string, string>> = {
  en: {
    title: "Buy in Google Play",
    lead: "Payment goes through your Google Play account. Access opens as soon as Google confirms the payment.",
    monthly: "Monthly subscription",
    monthlyNote: "Renews every month until you cancel in Google Play.",
    intro: "first week {intro}, then {price} per month",
    perMonth: "{price} per month",
    pass: "{days}-day pass",
    passNote: "One payment, no renewal.",
    subscribe: "Subscribe",
    buy: "Buy",
    loading: "Loading Google Play prices…",
    unavailable: "Google Play purchases are not available on this device right now. Try again later.",
    // Only an old session from before 2026-12-17 can get this; Telegram is not needed.
    linkTelegram:
      "Your sign-in is out of date. Sign out and sign in again (e-mail or Google is enough), then buy.",
    done: "Payment confirmed. Access is open until {date}.",
    pending: "Google Play is still processing the payment. Access opens once it is paid.",
    error:
      "The payment was not confirmed yet. If money was charged, reopen this page: access is restored automatically.",
    manage: "Manage subscription in Google Play",
  },
  ru: {
    title: "Покупка через Google Play",
    lead: "Оплата проходит через ваш аккаунт Google Play. Доступ открывается сразу после подтверждения оплаты Google.",
    monthly: "Ежемесячная подписка",
    monthlyNote: "Продлевается каждый месяц, пока вы не отмените её в Google Play.",
    intro: "первая неделя {intro}, затем {price} в месяц",
    perMonth: "{price} в месяц",
    pass: "Доступ на {days} дней",
    passNote: "Одна оплата, без продления.",
    subscribe: "Оформить",
    buy: "Купить",
    loading: "Загружаем цены Google Play…",
    unavailable: "Покупки Google Play сейчас недоступны на этом устройстве. Попробуйте позже.",
    // Only an old session from before 2026-12-17 can get this; Telegram is not needed.
    linkTelegram:
      "Вход устарел. Выйдите и войдите снова (достаточно e-mail или Google), затем купите.",
    done: "Оплата подтверждена. Доступ открыт до {date}.",
    pending: "Google Play ещё обрабатывает оплату. Доступ откроется, когда она пройдёт.",
    error:
      "Оплата пока не подтверждена. Если деньги списаны, откройте эту страницу снова: доступ восстановится автоматически.",
    manage: "Управлять подпиской в Google Play",
  },
  bg: {
    title: "Покупка през Google Play",
    lead: "Плащането минава през вашия акаунт в Google Play. Достъпът се отваря веднага след потвърждение от Google.",
    monthly: "Месечен абонамент",
    monthlyNote: "Подновява се всеки месец, докато не го откажете в Google Play.",
    intro: "първа седмица {intro}, след това {price} на месец",
    perMonth: "{price} на месец",
    pass: "Достъп за {days} дни",
    passNote: "Едно плащане, без подновяване.",
    subscribe: "Абонирай се",
    buy: "Купи",
    loading: "Зареждаме цените от Google Play…",
    unavailable: "Покупките през Google Play не са достъпни на това устройство в момента. Опитайте по-късно.",
    // Only an old session from before 2026-12-17 can get this; Telegram is not needed.
    linkTelegram:
      "Входът е остарял. Излезте и влезте отново (достатъчни са имейл или Google), след това купете.",
    done: "Плащането е потвърдено. Достъпът е отворен до {date}.",
    pending: "Google Play още обработва плащането. Достъпът ще се отвори, когато мине.",
    error:
      "Плащането още не е потвърдено. Ако сумата е изтеглена, отворете страницата отново: достъпът се възстановява автоматично.",
    manage: "Управление на абонамента в Google Play",
  },
  es: {
    title: "Comprar en Google Play",
    lead: "El pago se hace con tu cuenta de Google Play. El acceso se abre en cuanto Google confirma el pago.",
    monthly: "Suscripción mensual",
    monthlyNote: "Se renueva cada mes hasta que la canceles en Google Play.",
    intro: "primera semana {intro}, después {price} al mes",
    perMonth: "{price} al mes",
    pass: "Acceso de {days} días",
    passNote: "Un solo pago, sin renovación.",
    subscribe: "Suscribirse",
    buy: "Comprar",
    loading: "Cargando precios de Google Play…",
    unavailable: "Las compras de Google Play no están disponibles ahora en este dispositivo. Inténtalo más tarde.",
    // Only an old session from before 2026-12-17 can get this; Telegram is not needed.
    linkTelegram:
      "Tu sesión está desactualizada. Cierra sesión y vuelve a entrar (basta con e-mail o Google), luego compra.",
    done: "Pago confirmado. El acceso está abierto hasta el {date}.",
    pending: "Google Play aún está procesando el pago. El acceso se abrirá cuando se complete.",
    error:
      "El pago aún no está confirmado. Si se cobró, vuelve a abrir esta página: el acceso se restaura automáticamente.",
    manage: "Gestionar la suscripción en Google Play",
  },
};

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

interface Props {
  session: string;
  language: string;
}

const PlayStorePurchases = ({ session, language }: Props) => {
  const t = T[language as Lang] ?? T.en;
  const [catalog, setCatalog] = useState<PlayCatalog | null | undefined>(undefined);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const showResult = (r: BuyResult | null) => {
    if (!r) return;
    if (!("code" in r)) {
      if (r.active && r.expiresAt) setMessage(fill(t.done, { date: new Date(r.expiresAt).toLocaleDateString() }));
      return;
    }
    if (r.code === "CANCELLED") return;
    if (r.code === "TELEGRAM_LINK_REQUIRED") setMessage(t.linkTelegram);
    else if (r.code === "PAYMENT_PENDING") setMessage(t.pending);
    else setMessage(t.error);
  };

  useEffect(() => {
    let alive = true;
    (async () => {
      const cat = await loadPlayCatalog();
      if (!alive) return;
      setCatalog(cat);
      const restored = await restorePlayPurchases(session);
      if (alive && restored) showResult(restored);
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  const buy = async (offer: PlayOffer) => {
    setMessage(null);
    setBusy(offer.productId);
    try {
      const account = await checkPlayAccount(session);
      if (!account.ok) {
        showResult(account);
        return;
      }
      showResult(await buyOnPlay(session, offer));
    } finally {
      setBusy(null);
    }
  };

  if (catalog === undefined) {
    return (
      <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" /> {t.loading}
      </p>
    );
  }
  if (!catalog || (!catalog.subscription && catalog.passes.length === 0)) {
    return (
      <p className="mt-4 rounded-lg border border-border bg-muted/50 p-4 text-sm text-muted-foreground">{t.unavailable}</p>
    );
  }

  const sub = catalog.subscription;
  return (
    <div className="mt-4 space-y-4">
      <div>
        <h3 className="text-base font-semibold text-foreground">{t.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{t.lead}</p>
      </div>
      {message && (
        <p className="rounded-lg border border-primary/40 bg-primary/10 p-3 text-sm text-foreground">{message}</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {sub && (
          <Card className="flex flex-col border-primary/50 bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-foreground">{t.monthly}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-3">
              <p className="text-lg font-bold text-foreground">
                {sub.introPrice
                  ? fill(t.intro, { intro: sub.introPrice, price: sub.price })
                  : fill(t.perMonth, { price: sub.price })}
              </p>
              <p className="flex-1 text-xs text-muted-foreground">{t.monthlyNote}</p>
              <Button disabled={busy !== null} onClick={() => buy(sub)}>
                {busy === sub.productId && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t.subscribe}
              </Button>
            </CardContent>
          </Card>
        )}
        {catalog.passes.map((p) => {
          const days = Number(p.productId.replace(/\D/g, ""));
          return (
            <Card key={p.productId} className="flex flex-col border-border bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-foreground">{fill(t.pass, { days })}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3">
                <p className="text-lg font-bold text-foreground">{p.price}</p>
                <p className="flex-1 text-xs text-muted-foreground">{t.passNote}</p>
                <Button variant="outline" disabled={busy !== null} onClick={() => buy(p)}>
                  {busy === p.productId && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {t.buy}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <a
        className="inline-block text-sm text-primary underline"
        href="https://play.google.com/store/account/subscriptions?package=com.aibyteconsult.trading"
        target="_blank"
        rel="noopener noreferrer"
      >
        {t.manage}
      </a>
    </div>
  );
};

export default PlayStorePurchases;
