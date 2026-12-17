import { Capacitor, registerPlugin } from "@capacitor/core";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import { InAppReview } from "@capacitor-community/in-app-review";
import { NativeBiometric } from "@capgo/capacitor-native-biometric";
import type { AppPayload } from "@/features/nics/types";

/*
 * Phone features of the Google Play app (src/app-native): offline cache,
 * home-screen widget, sharing a closed trade, rating prompt, fingerprint lock.
 * Every call is safe on the web build too (it just does nothing there).
 */

const native = () => Capacitor.isNativePlatform();
const read = <T>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
};
const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: the feature just skips this time */
  }
};

// 7. Offline cache: the last dashboard this account received.
const CACHE_KEY = "nics_app_payload";
export const readCachedPayload = (): AppPayload | null => read<AppPayload | null>(CACHE_KEY, null);
export const saveCachedPayload = (payload: AppPayload) => write(CACHE_KEY, payload);
export const clearCachedPayload = () => {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch {
    /* nothing saved */
  }
};

const signedR = (value: number) => `${value > 0 ? "+" : ""}${Number(value || 0).toFixed(2)}R`;

// 5. Home-screen widget (native/android .../TradingWidget.java). The app hands
// it ready text; the widget itself never goes to the network.
interface WidgetPlugin {
  update(options: { title: string; line1: string; line2: string; updated: string }): Promise<void>;
}
const Widget = registerPlugin<WidgetPlugin>("NicsWidget");

export const updateWidget = (payload: AppPayload) => {
  if (!native()) return;
  const latest = payload.activeSignals[0];
  const week = payload.performance?.periods?.["7d"];
  const line1 = latest
    ? `${latest.direction} ${latest.label || latest.symbol} · entry ${latest.entryLow}–${latest.entryHigh}`
    : `No active signal · ${payload.activeSignals.length} open`;
  const line2 = week
    ? `7 days: ${week.closedSignals} closed · ${signedR(week.totalR)} · win ${Number(week.winRatePercent || 0).toFixed(0)}%`
    : "";
  const updated = new Date(payload.generatedAt || Date.now()).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  void Widget.update({ title: "NICS Trading", line1, line2, updated }).catch(() => undefined);
};

// 6. Share a closed trade as a picture: real numbers from the history only.
const drawTradeCard = (row: AppPayload["history"][number]): string => {
  const size = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, "#151923");
  bg.addColorStop(1, "#07090f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#fbbf24";
  ctx.font = "600 44px system-ui, sans-serif";
  ctx.fillText("NICS Trading Ecosystem", 80, 130);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "34px system-ui, sans-serif";
  ctx.fillText("Closed trade scenario", 80, 190);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 110px system-ui, sans-serif";
  ctx.fillText(row.label || row.symbol, 80, 400);
  ctx.fillStyle = row.direction === "LONG" ? "#34d399" : "#fb7185";
  ctx.font = "600 56px system-ui, sans-serif";
  ctx.fillText(row.direction, 80, 490);

  const r = Number(row.realizedR) || 0;
  ctx.fillStyle = r > 0 ? "#34d399" : r < 0 ? "#fb7185" : "#cbd5e1";
  ctx.font = "800 200px system-ui, sans-serif";
  ctx.fillText(signedR(r), 80, 740);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "34px system-ui, sans-serif";
  const closed = row.closedAt ? new Date(row.closedAt).toLocaleString() : "";
  ctx.fillText(`Entry ${row.entryLow}–${row.entryHigh} · Stop ${row.stopLoss}`, 80, 830);
  if (closed) ctx.fillText(`Closed ${closed}`, 80, 880);
  ctx.fillStyle = "#64748b";
  ctx.font = "28px system-ui, sans-serif";
  ctx.fillText("R = result in units of the planned risk. Not financial advice.", 80, 980);
  ctx.fillText("aibyteconsult.com/trading", 80, 1025);
  return canvas.toDataURL("image/png").split(",")[1];
};

export const shareTrade = async (row: AppPayload["history"][number]) => {
  const text = `${row.label || row.symbol} ${row.direction} ${signedR(Number(row.realizedR))} · NICS Trading Ecosystem · https://aibyteconsult.com/trading`;
  if (!native()) {
    await navigator.share?.({ text }).catch(() => undefined);
    return;
  }
  try {
    const file = await Filesystem.writeFile({
      path: `nics-trade-${row.signalId.slice(0, 40)}.png`,
      data: drawTradeCard(row),
      directory: Directory.Cache,
    });
    await Share.share({ text, files: [file.uri], dialogTitle: "Share" });
  } catch {
    await Share.share({ text }).catch(() => undefined);
  }
};

// 7. Rating prompt: once a closed winning trade has been seen, on the third
// app start or later, at most every 60 days. Google decides whether the
// dialog actually shows.
const REVIEW_KEY = "nics_app_review";
export const maybeAskForReview = (payload: AppPayload) => {
  if (!native()) return;
  const state = read<{ opens: number; askedAt: number }>(REVIEW_KEY, { opens: 0, askedAt: 0 });
  state.opens += 1;
  const hasWin = payload.history.some((row) => Number(row.realizedR) > 0);
  const due = Date.now() - state.askedAt > 60 * 24 * 3600 * 1000;
  if (hasWin && state.opens >= 3 && due) {
    state.askedAt = Date.now();
    void InAppReview.requestReview().catch(() => undefined);
  }
  write(REVIEW_KEY, state);
};

// 4. Fingerprint / face lock.
const LOCK_KEY = "nics_app_biometric";
export const biometricEnabled = () => read<boolean>(LOCK_KEY, false);
export const setBiometricEnabled = (value: boolean) => write(LOCK_KEY, value);
export const biometricAvailable = async () => {
  if (!native()) return false;
  try {
    return (await NativeBiometric.isAvailable()).isAvailable;
  } catch {
    return false;
  }
};
export const verifyBiometric = async (title: string) => {
  try {
    await NativeBiometric.verifyIdentity({ title, reason: title, maxAttempts: 5 });
    return true;
  } catch {
    return false;
  }
};
