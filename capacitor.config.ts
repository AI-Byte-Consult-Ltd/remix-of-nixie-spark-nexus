import type { CapacitorConfig } from "@capacitor/cli";

/**
 * NICS Trading Ecosystem native app for Google Play (Capacitor), same setup as AquaTerra.
 * Same package id as the first Google Play build (TWA in android/trading, versionCode 1), so this
 * build is an update of the same listing, signed with the same upload key.
 * Since 1.2.0 the app's own files ship inside the app (webDir dist-app, built from
 * src/app-native by vite.app.config.ts): it no longer opens the website. Only data comes from
 * the n8n webhooks, through native HTTP (CapacitorHttp), which needs no CORS rule for the app.
 * Build: npm run app:build, then native/android (Gradle bundleRelease).
 */
const config: CapacitorConfig = {
  appId: "com.aibyteconsult.trading",
  appName: "NICS Trading",
  webDir: "dist-app",
  backgroundColor: "#07090f",
  android: { path: "native/android", backgroundColor: "#07090f" },
  server: { androidScheme: "https" },
  plugins: {
    CapacitorHttp: { enabled: true },
    SplashScreen: { launchShowDuration: 0, launchAutoHide: true, backgroundColor: "#07090f", showSpinner: false },
    SystemBars: { insetsHandling: "css", style: "DARK" },
    PushNotifications: { presentationOptions: ["badge", "sound", "alert"] },
  },
};

export default config;
