import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { BellRing, CreditCard, LineChart, ShieldCheck, Fingerprint, LayoutGrid, Lock, LogOut, Star, Trash2, UserRound } from "lucide-react";
import { InAppReview } from "@capacitor-community/in-app-review";
import { Switch } from "@/components/ui/switch";
import type { AppPayload } from "@/features/nics/types";
import {
  biometricAvailable,
  biometricEnabled,
  clearCachedPayload,
  maybeAskForReview,
  readCachedPayload,
  saveCachedPayload,
  setBiometricEnabled,
  shareTrade,
  updateWidget,
  verifyBiometric,
} from "./features";
import { Browser } from "@capacitor/browser";
import { App as CapApp } from "@capacitor/app";
import NicsTraderApp, { type NativeScreen } from "@/pages/NicsTraderApp";
import PlayStorePurchases from "@/pages/cabinet/PlayStorePurchases";
import { EmailLogin } from "@/features/cabinet/LoginMethods";
import { createCabinetTranslator } from "@/features/cabinet/i18n";
import { useCabinetAuth } from "@/features/cabinet/useCabinetAuth";
import type { CabinetLanguage } from "@/features/cabinet/types";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { nativeStrings, type NativeStrings } from "./strings";
import AlertsScreen, { alertTitle, callAlerts, notifyFiredAlerts } from "./AlertsScreen";
import { registerPush, unregisterPush } from "./push";
import { BrandBackground, BrandLogo, BrandTitle, Splash } from "./Brand";
import brandLogo from "./nics-logo.webp";

const SITE = "https://aibyteconsult.com";
const APP_LANGUAGES: CabinetLanguage[] = ["en", "bg", "es", "pt"];

export const openExternal = (url: string) => {
  void Browser.open({ url }).catch(() => window.open(url, "_blank", "noopener"));
};

const Login = ({ language, s }: { language: CabinetLanguage; s: NativeStrings }) => {
  const auth = useCabinetAuth();
  const t = useMemo(() => createCabinetTranslator(language), [language]);
  const icons = [LineChart, BellRing, ShieldCheck];
  return (
    <BrandBackground>
      <main
        className="flex min-h-screen flex-col justify-center px-6 pb-8"
        style={{ paddingTop: "calc(var(--safe-area-inset-top, env(safe-area-inset-top, 0px)) + 24px)" }}
      >
        <div className="mx-auto w-full max-w-sm">
          <div className="text-center">
            <BrandLogo size={84} />
            <div className="mt-5">
              <BrandTitle />
            </div>
            <p className="mt-2 text-sm text-slate-300">{s.welcome}</p>
            <p className="mt-1 text-xs tracking-wide text-slate-500">{s.markets}</p>
          </div>
          <ul className="mt-7 space-y-2.5">
            {s.features.map((text, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={text} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.035] px-4 py-3 backdrop-blur">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-400/15 text-amber-300">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="text-[13px] leading-snug text-slate-200">{text}</span>
                </li>
              );
            })}
          </ul>
          <Card className="mt-6 border-white/10 bg-[#0b1020]/80 text-white shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur">
            <CardContent className="space-y-3 p-5">
              <p className="text-sm text-slate-300">{s.signInLead}</p>
              <EmailLogin
                t={t}
                language={language}
                onAccountSession={async (accountSession) => {
                  await auth.loginEmail(accountSession, language);
                }}
              />
              {auth.loginError && <p className="text-xs text-rose-300">{t("errorNetwork")}</p>}
            </CardContent>
          </Card>
          <div className="mt-5 flex justify-center gap-4 text-xs text-slate-500">
            <button onClick={() => openExternal(`${SITE}/terms`)}>{s.terms}</button>
            <button onClick={() => openExternal(`${SITE}/privacy`)}>{s.privacy}</button>
          </div>
        </div>
      </main>
    </BrandBackground>
  );
};

const BiometricSetting = ({ s }: { s: NativeStrings }) => {
  const [enabled, setEnabled] = useState(biometricEnabled());
  const [available, setAvailable] = useState<boolean | null>(null);
  useEffect(() => {
    void biometricAvailable().then(setAvailable);
  }, []);
  return (
    <Card className="border-white/10 bg-white/[0.045] text-white shadow-none">
      <CardContent className="flex items-start gap-3 p-5">
        <Fingerprint className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
        <div className="flex-1">
          <p className="text-sm font-medium">{s.biometric}</p>
          <p className="mt-1 text-xs text-slate-500">
            {available === false ? s.biometricUnavailable : s.biometricNote}
          </p>
        </div>
        <Switch
          checked={enabled}
          disabled={!available}
          onCheckedChange={async (next) => {
            // Turning it on asks once, so nobody locks themselves out.
            if (next && !(await verifyBiometric(s.biometric))) return;
            setBiometricEnabled(next);
            setEnabled(next);
          }}
        />
      </CardContent>
    </Card>
  );
};

// 4. Lock screen: on start and after the app was in the background for a minute.
const useBiometricLock = () => {
  const [locked, setLocked] = useState(biometricEnabled());
  const hiddenAt = useRef(0);
  useEffect(() => {
    const listeners = [
      CapApp.addListener("pause", () => {
        hiddenAt.current = Date.now();
      }),
      CapApp.addListener("resume", () => {
        if (biometricEnabled() && Date.now() - hiddenAt.current > 60_000) setLocked(true);
      }),
    ];
    return () => {
      listeners.forEach((l) => void l.then((h) => h.remove()));
    };
  }, []);
  return { locked, unlock: () => setLocked(false) };
};

const LockScreen = ({ s, onUnlock }: { s: NativeStrings; onUnlock: () => void }) => {
  const tryUnlock = useCallback(async () => {
    if (await verifyBiometric(s.unlockTitle)) onUnlock();
  }, [onUnlock, s.unlockTitle]);
  useEffect(() => {
    void tryUnlock();
  }, [tryUnlock]);
  return (
    <BrandBackground>
    <main className="grid min-h-screen place-items-center px-6">
      <div className="space-y-5 text-center">
        <BrandLogo size={84} />
        <Lock className="mx-auto h-6 w-6 text-amber-300" />
        <p className="text-sm text-slate-300">{s.unlockTitle}</p>
        <Button onClick={() => void tryUnlock()} className="bg-amber-400 text-black hover:bg-amber-300">
          <Fingerprint className="mr-2 h-4 w-4" />
          {s.unlock}
        </Button>
      </div>
    </main>
    </BrandBackground>
  );
};

const AccountScreen = ({
  s,
  email,
  onSignOut,
  extra,
}: {
  s: NativeStrings;
  email: string;
  onSignOut: () => void;
  extra?: ReactNode;
}) => {
  const [version, setVersion] = useState("");
  useEffect(() => {
    CapApp.getInfo()
      .then((info) => setVersion(`${info.version} (${info.build})`))
      .catch(() => setVersion(""));
  }, []);
  return (
    <section className="space-y-3">
      <Card className="border-white/10 bg-white/[0.045] text-white shadow-none">
        <CardContent className="space-y-1 p-5">
          <p className="text-xs text-slate-500">{s.signedInAs}</p>
          <p className="font-medium">{email || "—"}</p>
        </CardContent>
      </Card>
      {extra}
      <BiometricSetting s={s} />
      <Card className="border-white/10 bg-white/[0.045] text-white shadow-none">
        <CardContent className="p-2">
          <Button
            variant="ghost"
            className="w-full justify-start text-slate-200"
            onClick={() => void InAppReview.requestReview().catch(() => undefined)}
          >
            <Star className="mr-2 h-4 w-4 text-amber-300" />
            {s.rateApp}
          </Button>
        </CardContent>
      </Card>
      <Card className="border-white/10 bg-white/[0.045] text-white shadow-none">
        <CardContent className="space-y-3 p-5">
          <Button variant="outline" className="w-full border-white/15 bg-transparent" onClick={onSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            {s.signOut}
          </Button>
          <Button
            variant="ghost"
            className="w-full text-rose-300 hover:bg-rose-400/10 hover:text-rose-200"
            onClick={() => openExternal(`${SITE}/delete/`)}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            {s.deleteAccount}
          </Button>
          <p className="text-center text-[11px] text-slate-500">{s.deleteAccountNote}</p>
        </CardContent>
      </Card>
      <div className="flex justify-center gap-4 text-xs text-slate-500">
        <button onClick={() => openExternal(`${SITE}/terms`)}>{s.terms}</button>
        <button onClick={() => openExternal(`${SITE}/privacy`)}>{s.privacy}</button>
      </div>
      {version && (
        <p className="text-center text-[11px] text-slate-600">
          {s.appVersion} {version}
        </p>
      )}
    </section>
  );
};

const NativeApp = () => {
  const { language: siteLanguage } = useLanguage();
  const language: CabinetLanguage = APP_LANGUAGES.includes(siteLanguage as CabinetLanguage)
    ? (siteLanguage as CabinetLanguage)
    : "en";
  const s = nativeStrings(language);
  const auth = useCabinetAuth();
  const { isAuthenticated, refresh } = auth;
  const lock = useBiometricLock();
  // Start screen: at least 1.4 s, so the brand is seen and the first data can load behind it.
  const [splashDone, setSplashDone] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setSplashDone(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);
  const reviewChecked = useRef(false);
  const cached = useMemo(() => readCachedPayload(), []);
  const onPayload = useCallback((payload: AppPayload) => {
    saveCachedPayload(payload);
    updateWidget(payload);
    // Alerts that fired while the app was closed: a phone notification now.
    const current = auth.session;
    if (current) {
      void callAlerts({ action: "list", session: current }).then((r) => {
        if (r.ok && r.alerts) void notifyFiredAlerts(r.alerts, (a) => alertTitle(a, s.alertTexts));
      });
    }
    if (!reviewChecked.current) {
      reviewChecked.current = true;
      maybeAskForReview(payload);
    }
  }, [auth.session, s.alertTexts]);
  const signOut = useCallback(() => {
    clearCachedPayload();
    if (auth.session) void unregisterPush(auth.session);
    auth.logout();
  }, [auth]);

  useEffect(() => {
    if (isAuthenticated && auth.session) void registerPush(auth.session, language);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, auth.session]);

  useEffect(() => {
    if (isAuthenticated) void refresh(language);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  if (auth.isLoading || !splashDone) return <Splash tagline={s.welcome} markets={s.markets} />;
  if (!isAuthenticated || !auth.session) return <Login language={language} s={s} />;
  if (lock.locked) return <LockScreen s={s} onUnlock={lock.unlock} />;

  const session = auth.session;
  const screens: NativeScreen[] = [
    {
      key: "alerts",
      icon: BellRing,
      label: s.alerts,
      render: () => <AlertsScreen session={session} t={s.alertTexts} />,
    },
    {
      key: "subscription",
      icon: CreditCard,
      label: s.subscription,
      render: () => <PlayStorePurchases session={session} language={language} />,
    },
    {
      key: "account",
      icon: UserRound,
      label: s.account,
      render: () => <AccountScreen s={s} email={auth.user?.email ?? ""} onSignOut={signOut} />,
    },
    { key: "more", icon: LayoutGrid, label: s.more, render: () => null },
  ];

  return (
    <NicsTraderApp
      cabinetSession={session}
      cabinetLanguage={language}
      onCabinetSessionInvalid={signOut}
      nativeApp
      onNativePayload={onPayload}
      nativeCachedPayload={cached}
      nativeOfflineText={s.offline}
      onShareTrade={(row) => void shareTrade(row)}
      shareTradeLabel={s.share}
      nativeLogo={brandLogo}
      nativeScreens={screens}
      nativeTabs={["dashboard", "signals", "alerts", "subscription", "more"]}
    />
  );
};

export default NativeApp;
