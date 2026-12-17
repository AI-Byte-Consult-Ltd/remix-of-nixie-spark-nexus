// The Google Play app (package com.aibyteconsult.trading) is a Trusted Web
// Activity: it opens this site at /trading/?source=twa. Google Play rules do
// not allow an Android app to sell digital subscriptions through any payment
// other than Google Play Billing, or to send users to pay elsewhere. So inside
// the app we hide the Revolut / Telegram purchase buttons until Play Billing
// is connected. The flag is kept for the whole app session (sessionStorage),
// because later pages no longer carry ?source=twa.
const KEY = "nics_android_app";
const PACKAGE = "com.aibyteconsult.trading";

export const isAndroidApp = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const fromApp =
      params.get("source") === "twa" || document.referrer.startsWith(`android-app://${PACKAGE}`);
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
