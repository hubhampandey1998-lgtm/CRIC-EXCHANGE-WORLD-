# CRIC EXCHANGE — Royal Premium Starter

A responsive cricket-club web app that can also be packaged as an Android APK using Capacitor.

## 1. Firebase setup
This project is preconfigured with the Firebase Web config supplied in the conversation for project `cric-exchange-9e455`.
- Firebase Authentication → Email/Password must be enabled.
- Firestore Database must exist.
- Publish `firebase.rules` in Firestore → Rules.
- Add your deployed website domain in Authentication → Settings → Authorized domains.

Firebase web API keys are public configuration identifiers. Never put a Firebase Admin SDK service-account private key in frontend code.

## 2. Run/build website
Install Node.js, then in this folder:
```bash
npm install
npm run build
```
The production website is generated in `dist/`. Deploy that folder to Firebase Hosting, Netlify, or another static host.

For local preview:
```bash
npm run start
```

## 3. Build Android APK
Android APK compilation requires Android SDK/Gradle, normally through Android Studio or a cloud CI runner.
```bash
npm install
npm run build
npx cap add android
npx cap sync android
```
Open the `android/` folder in Android Studio and build a signed APK from Build → Generate Signed Bundle / APK.
Do not commit signing keystores or passwords to GitHub.

## 4. GitHub Actions
Workflow `.github/workflows/android-apk.yml` builds a debug APK after you push the project to GitHub. Download it from the workflow run's Artifacts section. Debug APK is for testing, not Play Store release.

## Included
- Premium black/gold responsive dashboard
- Firebase email/password signup and login
- User profile and password reset
- Match centre demo fixtures
- Cricket news and stats content slots
- Virtual-only prediction arena and sample leaderboard
- Premium membership presentation (no payment collection)
- Ad placement placeholders

## Must be connected before production
- Live scores/news: licensed cricket data provider/API and API-key proxy on a backend (never expose secret API keys in browser code).
- Ads: approved AdMob app/ad-unit IDs for Android; AdSense site approval and site code for web. Do not click your own ads.
- Payments: compliant payment gateway, server-side subscription verification and terms/refund policy.
- Admin: implement trusted server-side role assignment and protected admin endpoints before adding an admin panel.
- Push notifications: Firebase Cloud Messaging setup and platform-specific configuration.

This starter intentionally uses demo match content and virtual coins only. It does not support cash betting, deposits, withdrawals, or cash prizes.
