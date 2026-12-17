import { Capacitor } from "@capacitor/core";

// The Google Play app (package com.aibyteconsult.trading) opens this site: version
// 1.0.0 as a Trusted Web Activity at /trading/?source=twa, version 1.1.0+ as a
// Capacitor app at /trading/?source=app with Google Play Billing (src/native/playBilling.ts).
// Google Play rules do
// not allow an Android app to sell digital subscriptions through any payment
// other than Google Play Billing, or to send users to pay elsewhere. So inside
// the app we always hide the Revolut / Telegram purchase buttons; the Capacitor
// app shows Google Play purchases in the cabinet instead. The flag is kept for the
// whole app session (sessionStorage), because later pages no longer carry ?source=.
const KEY = "nics_android_app";
const PACKAGE = "com.aibyteconsult.trading";

export const isAndroidApp = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const fromApp =
      Capacitor.isNativePlatform() ||
      params.get("source") === "twa" ||
      params.get("source") === "app" ||
      document.referrer.startsWith(`android-app://${PACKAGE}`);
    if (fromApp) sessionStorage.setItem(KEY, "1");
    return fromApp || sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

const NOTICE: Record<string, string> = {
  ru: "В Android-приложении подписка будет оформляться через Google Play. Если подписка у вас уже есть, просто войдите в кабинет: доступ работает и здесь.",
  bg: "В Android приложението абонаментът ще се оформя през Google Play. Ако вече имате абонамент, просто влезте в кабинета: достъпът работи и тук.",
  es: "En la app de Android la suscripción se contratará a través de Google Play. Si ya tienes una suscripción, entra en tu cuenta: el acceso funciona también aquí.",
  en: "In the Android app the subscription will be available through Google Play. If you already have a subscription, just sign in to your account: your access works here too.",
};

export const androidAppNotice = (language: string): string => NOTICE[language] ?? NOTICE.en;

// Capacitor app (1.1.0+): purchases are in Cabinet -> Subscription, through Google Play.
const PLAY_NOTICE: Record<string, string> = {
  ru: "В приложении подписка и доступ на 7, 30 или 90 дней покупаются через Google Play: Кабинет → Подписка.",
  bg: "В приложението абонаментът и достъпът за 7, 30 или 90 дни се купуват през Google Play: Кабинет → Абонамент.",
  es: "En la app, la suscripción y el acceso de 7, 30 o 90 días se compran con Google Play: Cuenta → Suscripción.",
  en: "In the app, the subscription and 7, 30 or 90-day access are bought through Google Play: Cabinet → Subscription.",
};

export const androidPlayNotice = (language: string): string => PLAY_NOTICE[language] ?? PLAY_NOTICE.en;
