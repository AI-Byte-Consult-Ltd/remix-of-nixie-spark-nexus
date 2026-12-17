import type { CapacitorConfig } from "@capacitor/cli";

/**
 * NICS Trading Ecosystem native app for Google Play (Capacitor), same setup as AquaTerra and Pride.
 * Same package id as the first Google Play build (TWA in android/trading, versionCode 1), so this
 * build is an update of the same listing, signed with the same upload key.
 * The app shows the live site section /trading (server.url), so every site change reaches the app
 * without a new store release. Capacitor plugins (Google Play Billing through
 * @capgo/native-purchases, system browser for other sites) work on that origin.
 * native/www is only the offline fallback page.
 * Build: npx cap sync android, then native/android (Gradle bundleRelease).
 */
const config: CapacitorConfig = {
  appId: "com.aibyteconsult.trading",
  appName: "NICS Trading",
  webDir: "native/www",
  backgroundColor: "#050914",
  android: { path: "native/android", backgroundColor: "#050914" },
  server: {
    url: "https://aibyteconsult.com/trading/?source=app",
    androidScheme: "https",
    allowNavigation: ["aibyteconsult.com", "*.aibyteconsult.com"],
    errorPath: "index.html",
  },
  plugins: {
    SplashScreen: { launchShowDuration: 0, launchAutoHide: true, backgroundColor: "#050914", showSpinner: false },
  },
};

export default config;
