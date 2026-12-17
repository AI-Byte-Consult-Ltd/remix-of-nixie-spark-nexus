import { Capacitor } from "@capacitor/core";
import { PushNotifications } from "@capacitor/push-notifications";
import { callAlerts } from "./AlertsScreen";

/*
 * 1. Push notifications (Firebase Cloud Messaging): the phone gets a token from
 * Google, we save it on our server ([51 TRADER] register_device) for this account.
 * The server then sends reached price alerts and new trade analysis to it.
 * Nothing here runs in a browser build.
 */

const TOKEN_KEY = "nics_app_push_token";
let listenersAdded = false;

export const registerPush = async (session: string, language: string) => {
  if (!Capacitor.isNativePlatform()) return;
  try {
    let perm = await PushNotifications.checkPermissions();
    if (perm.receive === "prompt" || perm.receive === "prompt-with-rationale") {
      perm = await PushNotifications.requestPermissions();
    }
    if (perm.receive !== "granted") return;
    if (!listenersAdded) {
      listenersAdded = true;
      await PushNotifications.addListener("registration", ({ value }) => {
        try {
          localStorage.setItem(TOKEN_KEY, value);
        } catch {
          /* storage blocked: the token is still sent */
        }
        void callAlerts({ action: "register_device", session, token: value, language });
      });
      await PushNotifications.addListener("registrationError", () => {
        /* no Google Play services on this phone: alerts still show when the app opens */
      });
    }
    await PushNotifications.register();
  } catch {
    /* push not available: the app works without it */
  }
};

export const unregisterPush = async (session: string) => {
  if (!Capacitor.isNativePlatform()) return;
  let token: string | null = null;
  try {
    token = localStorage.getItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    token = null;
  }
  if (token) await callAlerts({ action: "unregister_device", session, token }).catch(() => undefined);
  try {
    await PushNotifications.unregister();
  } catch {
    /* nothing registered */
  }
};
