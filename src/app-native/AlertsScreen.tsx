import { FormEvent, useCallback, useEffect, useState } from "react";
import { BellRing, Loader2, Trash2 } from "lucide-react";
import { LocalNotifications } from "@capacitor/local-notifications";
import { Capacitor } from "@capacitor/core";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

/*
 * 3. Own price alerts. Stored and checked on our server every minute against
 * live broker 1-minute candles (n8n [51 TRADER] App Alerts API). An alert
 * fires once. The app also shows a phone notification for alerts that fired
 * since it last looked.
 */
export const ALERTS_URL = "https://n8n.aibyteconsult.com/webhook/nics-app-alerts";

export const ALERT_SYMBOLS = [
  "XAU/USD", "XAG/USD", "BTC/USD", "ETH/USD", "SOL/USD", "UKOUSDft", "USOUSD",
  "US500", "US100", "US30", "US2000", "GER40", "FRA40", "HK50", "JP225",
  "EUR/USD", "GBP/USD", "USD/JPY", "USD/CHF", "USD/CAD", "AUD/USD", "EUR/JPY", "GBP/JPY",
  "XPT/USD", "XPD/USD", "COPPER", "NVIDIA", "TSLA", "META", "AMAZON", "AMD", "NFLX", "PLTR", "TSM",
];
const LABEL: Record<string, string> = { UKOUSDft: "Brent (UKOUSD)", USOUSD: "WTI (USOUSD)" };

export interface PriceAlert {
  id: number;
  symbol: string;
  direction: "above" | "below";
  price: number;
  createdPrice: number | null;
  createdAt: string;
  triggeredAt: string | null;
  triggeredPrice: number | null;
  lastPrice: number | null;
}

export const callAlerts = async (body: Record<string, unknown>) => {
  const response = await fetch(ALERTS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return (await response.json().catch(() => ({ ok: false, code: "NETWORK" }))) as {
    ok: boolean;
    code?: string;
    alerts?: PriceAlert[];
    lastPrice?: number;
  };
};

const SEEN_KEY = "nics_app_alerts_seen";

// Phone notification for every alert that fired since the app last checked.
export const notifyFiredAlerts = async (alerts: PriceAlert[], title: (a: PriceAlert) => string) => {
  if (!Capacitor.isNativePlatform()) return;
  let seen: number[] = [];
  try {
    seen = JSON.parse(localStorage.getItem(SEEN_KEY) || "[]");
  } catch {
    seen = [];
  }
  const fresh = alerts.filter((a) => a.triggeredAt && !seen.includes(a.id));
  if (!fresh.length) return;
  localStorage.setItem(SEEN_KEY, JSON.stringify([...seen, ...fresh.map((a) => a.id)].slice(-200)));
  try {
    const permission = await LocalNotifications.checkPermissions();
    if (permission.display !== "granted") return;
    await LocalNotifications.schedule({
      notifications: fresh.map((a) => ({ id: a.id % 2147483647, title: title(a), body: "NICS Trading" })),
    });
  } catch {
    /* notifications off: the list still shows it */
  }
};

export interface AlertTexts {
  title: string;
  lead: string;
  symbol: string;
  price: string;
  add: string;
  above: string;
  below: string;
  now: string;
  fired: string;
  waiting: string;
  empty: string;
  limit: string;
  error: string;
}

export const alertTitle = (a: PriceAlert, t: AlertTexts) =>
  `${LABEL[a.symbol] ?? a.symbol} ${a.direction === "above" ? t.above : t.below} ${a.price}`;

const AlertsScreen = ({ session, t }: { session: string; t: AlertTexts }) => {
  const [alerts, setAlerts] = useState<PriceAlert[] | null>(null);
  const [symbol, setSymbol] = useState(ALERT_SYMBOLS[0]);
  const [price, setPrice] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    const r = await callAlerts({ action: "list", session });
    if (r.ok && r.alerts) {
      setAlerts(r.alerts);
      void notifyFiredAlerts(r.alerts, (a) => alertTitle(a, t));
    } else setAlerts((current) => current ?? []);
  }, [session, t]);

  useEffect(() => {
    void load();
    if (Capacitor.isNativePlatform()) void LocalNotifications.requestPermissions().catch(() => undefined);
  }, [load]);

  // Current price of the chosen market, from our live broker candles.
  const [lastFor, setLastFor] = useState<number | null>(null);
  useEffect(() => {
    let alive = true;
    setLastFor(null);
    fetch(`https://n8n.aibyteconsult.com/webhook/nics-market-heatmap?symbol=${encodeURIComponent(symbol)}&range=4h`)
      .then((r) => r.json())
      .then((d) => {
        if (alive && Number.isFinite(Number(d?.lastPrice))) setLastFor(Number(d.lastPrice));
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [symbol]);

  const add = async (event: FormEvent) => {
    event.preventDefault();
    const target = Number(price.replace(",", "."));
    if (!Number.isFinite(target) || target <= 0) return;
    setBusy(true);
    setMessage(null);
    // Direction from the current price: a level above it is "rises to".
    const reference = lastFor;
    const direction = reference != null && target < reference ? "below" : "above";
    const r = await callAlerts({ action: "add", session, symbol, direction, price: target });
    setBusy(false);
    if (r.ok) {
      setPrice("");
      void load();
    } else setMessage(r.code === "ALERT_LIMIT" ? t.limit : t.error);
  };

  const remove = async (id: number) => {
    setAlerts((list) => list?.filter((a) => a.id !== id) ?? null);
    await callAlerts({ action: "delete", session, id });
  };

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">{t.title}</h1>
        <p className="mt-1 text-xs text-slate-500">{t.lead}</p>
      </div>
      <Card className="border-white/10 bg-white/[0.045] text-white shadow-none">
        <CardContent className="p-4">
          <form onSubmit={(e) => void add(e)} className="space-y-3">
            <label className="block text-xs text-slate-400">
              {t.symbol}
              <select
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                className="mt-1 w-full rounded-md border border-white/15 bg-[#0d1017] px-3 py-2 text-sm text-white"
              >
                {ALERT_SYMBOLS.map((s) => (
                  <option key={s} value={s}>
                    {LABEL[s] ?? s}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs text-slate-400">
              {t.price}
              <Input
                inputMode="decimal"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder={lastFor != null ? String(lastFor) : ""}
                className="mt-1 border-white/15 bg-[#0d1017] text-white"
              />
              {lastFor != null && (
                <span className="mt-1 block text-[11px] text-slate-500">
                  {t.now} {lastFor}
                </span>
              )}
            </label>
            <Button type="submit" disabled={busy || !price} className="w-full bg-amber-400 text-black hover:bg-amber-300">
              {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BellRing className="mr-2 h-4 w-4" />}
              {t.add}
            </Button>
            {message && <p className="text-xs text-rose-300">{message}</p>}
          </form>
        </CardContent>
      </Card>
      {alerts === null ? (
        <Loader2 className="mx-auto h-5 w-5 animate-spin text-amber-300" />
      ) : alerts.length === 0 ? (
        <p className="text-center text-sm text-slate-500">{t.empty}</p>
      ) : (
        alerts.map((a) => (
          <Card key={a.id} className="border-white/10 bg-white/[0.045] text-white shadow-none">
            <CardContent className="flex items-center gap-3 p-4">
              <BellRing className={a.triggeredAt ? "h-5 w-5 text-emerald-300" : "h-5 w-5 text-slate-500"} />
              <div className="flex-1">
                <p className="text-sm font-medium">{alertTitle(a, t)}</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  {a.triggeredAt
                    ? `${t.fired} ${new Date(a.triggeredAt).toLocaleString()}`
                    : `${t.waiting}${a.lastPrice != null ? ` · ${t.now} ${a.lastPrice}` : ""}`}
                </p>
              </div>
              <button type="button" onClick={() => void remove(a.id)} className="p-2 text-slate-500" aria-label="Delete">
                <Trash2 className="h-4 w-4" />
              </button>
            </CardContent>
          </Card>
        ))
      )}
    </section>
  );
};

export default AlertsScreen;
