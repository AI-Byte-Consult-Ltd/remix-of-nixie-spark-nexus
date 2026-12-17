# NICS Trading Ecosystem: Android app (Google Play)

Trusted Web Activity generated with Bubblewrap 1.28.1 from
`https://aibyteconsult.com/trading.webmanifest`.

- Package: `com.aibyteconsult.trading` (cannot change after the first upload).
- Opens `https://aibyteconsult.com/trading/?source=twa`; the site hides
  non-Google payment buttons in this mode (`src/lib/androidApp.ts`).
- targetSdk/compileSdk 36, minSdk 24, Play Billing feature on.
- Domain link: `public/.well-known/assetlinks.json` must list the SHA-256 of
  the upload key AND of the Google Play app-signing key. The site is deployed
  with `gh-pages --dotfiles` and `public/.nojekyll` so `.well-known` is served.
- The upload keystore and its password are NOT in git.

Build: bump `appVersionCode`/`appVersionName` in `twa-manifest.json` and
`app/build.gradle`, then `./gradlew bundleRelease` and sign the bundle with
`jarsigner` (SHA256withRSA) using the upload key. `jcenter()` was replaced by
Google's Maven Central mirror because repo1.maven.org rate-limits builds.
