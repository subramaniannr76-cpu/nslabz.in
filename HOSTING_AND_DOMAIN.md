# NS labz.in — Domain, HTTPS, Firebase Hosting & AdSense Guide

> **Note:** No domain changes, paid services, or public deployments have been performed automatically. Complete these steps only when you are ready to launch.

## 1. Firebase Setup & Rules Deployment (Optional)
1. Configure Firebase Authentication (Google Sign-In) and Cloud Firestore in your Firebase Console and supply the `VITE_FIREBASE_*` environment variables at build time.
2. Review `firebase-blueprint.json`, `security_spec.md`, and `firestore.rules` before deploying broadly.
3. Verify both authorized admin emails (`nslabz.india@gmail.com` and `subramanian.nr76@gmail.com`) in `firestore.rules` require `email_verified == true`.

## 2. Connect Custom Domain (`https://nslabz.in`)
1. Run `npm run build` to produce the `dist/` bundle.
2. Deploy to Firebase Hosting (`firebase deploy --only hosting,firestore:rules`) only after explicit approval.
3. In **Firebase Console → Hosting → Add custom domain**, enter `nslabz.in` (and optionally `www.nslabz.in` redirecting to `nslabz.in`).
4. Add the DNS verification TXT and A records provided by Firebase at your domain registrar.
5. Wait for automatic SSL/TLS (HTTPS) certificate provisioning. Security headers (HSTS, nosniff, Referrer-Policy) are already configured in `firebase.json`.

## 3. Optional Google AdSense Integration
1. By default, AdSense is **disabled** (`enabled: false` in `src/config/site.ts`).
2. After `https://nslabz.in` is approved by Google AdSense:
   - Enter your Publisher ID (`ca-pub-...`) and Ad Slot IDs.
   - Add your `ads.txt` file inside `public/ads.txt`.
   - Enable placements inside the Admin Dashboard or `src/config/site.ts`.
