# Pikol Pipol — Zero to Production

## What you need before starting
- Node.js 20+ (`node -v`)
- Git
- A Firebase account (free Spark plan works)
- A Cloudflare account (free)
- A GitHub account

---

## STEP 1 — Unzip and open the project

```bash
unzip pikol-pipol.zip
cd pikol-pipol
code .          # or open in your IDE
```

---

## STEP 2 — Install dependencies

```bash
npm install
```

If you see peer dependency warnings, ignore them. If you see errors, run:

```bash
npm install --legacy-peer-deps
```

---

## STEP 3 — Create your Firebase project

1. Go to https://console.firebase.google.com
2. Click **Add project** → name it `pikol-pipol` → Continue
3. Disable Google Analytics for now (you can enable later) → Create project

### Enable Authentication
1. Left sidebar → **Build → Authentication**
2. Click **Get started**
3. Enable **Email/Password** → Save
4. Enable **Google** → enter your support email → Save

### Enable Firestore
1. Left sidebar → **Build → Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** → Next
4. Pick region closest to Philippines: `asia-southeast1` (Singapore) → Enable

### Enable Storage
1. Left sidebar → **Build → Storage**
2. Click **Get started** → Next → Done

### Get your web config
1. Project Overview (home icon) → click **</>** (web icon)
2. App nickname: `pikol-pipol-web` → Register app
3. Copy the `firebaseConfig` object — you'll need these values in Step 4

---

## STEP 4 — Create your .env.local

In the project root, create a new file called `.env.local`:

```bash
touch .env.local
```

Open it and paste (replace ALL values with your actual Firebase config):

```
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=pikol-pipol-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=pikol-pipol-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=pikol-pipol-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123

VITE_ENABLE_ANALYTICS=false
VITE_USE_EMULATOR=false
VITE_DEFAULT_LOCALE=en
```

Leave these blank for now (add later when needed):
```
VITE_FIREBASE_MEASUREMENT_ID=
VITE_FIREBASE_VAPID_KEY=
VITE_SENTRY_DSN=
VITE_STRIPE_PUBLISHABLE_KEY=
VITE_PAYMENT_BACKEND_URL=
VITE_DUPR_API_KEY=
```

---

## STEP 5 — Deploy Firestore security rules

Install Firebase CLI if you haven't:

```bash
npm install -g firebase-tools
firebase login
```

In the project root:

```bash
firebase init firestore
```

When prompted:
- **Use an existing project** → select your `pikol-pipol` project
- **What file should be used for Firestore Rules?** → `firestore.rules` (already exists — press Enter)
- **What file should be used for Firestore indexes?** → `firestore.indexes.json` (already exists — press Enter)

Then deploy the rules:

```bash
firebase deploy --only firestore:rules,firestore:indexes
```

---

## STEP 6 — Switch from mock data to Firebase

Open `src/hooks/useRealtimeMatch.ts` and change:
```ts
const MOCK_MODE = true;
```
to:
```ts
const MOCK_MODE = false;
```

Open `src/hooks/useRealtimeFeed.ts` and do the same.

Then open `src/queries/players.ts` and replace the mock `queryFn`:

```ts
// BEFORE (mock):
queryFn: async (): Promise<Player[]> =>
  [...MOCK_PLAYERS].sort((a, b) => b.rating - a.rating).slice(0, n),

// AFTER (Firebase):
queryFn: async (): Promise<Player[]> => {
  const { getLeaderboard } = await import('@/services/players');
  return getLeaderboard(n);
},
```

Do the same in `src/queries/matches.ts` for `useUpcomingMatches`:

```ts
// AFTER:
queryFn: async (): Promise<Match[]> => {
  const { getUpcomingMatchesForPlayer } = await import('@/services/matches');
  const { auth } = await import('@/services/firebase');
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  return getUpcomingMatchesForPlayer(uid);
},
```

---

## STEP 7 — Generate PWA icons

```bash
npm install -D sharp
node scripts/generate-icons.js
```

This creates `public/icons/icon-192.png` and `public/icons/icon-512.png` (and other sizes) from the SVG paddle logo.

---

## STEP 8 — Type check and run tests

```bash
npm run typecheck
```

Fix any errors before continuing. Common ones:
- If you get `Cannot find module 'virtual:pwa-register/react'` → already fixed in `vite-env.d.ts`
- If you get a Firebase import error → check your `.env.local` values are correct

```bash
npm run test:run
```

All suites should pass. If any fail, check the mock setup in `src/test/setup.ts`.

---

## STEP 9 — Production build

```bash
npm run build
```

This runs TypeScript compile + Vite bundler. Output goes to `dist/`.

Check the build:

```bash
npm run preview
```

Open http://localhost:4173 — the full app should load, but auth will require real Firebase credentials.

---

## STEP 10 — Deploy to Cloudflare Pages

### Option A — Connect via GitHub (recommended, auto-deploys on push)

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit — Pikol Pipol v0.1.0"
git remote add origin https://github.com/YOUR_USERNAME/pikol-pipol.git
git push -u origin main
```

2. Go to https://dash.cloudflare.com → **Workers & Pages** → **Create application** → **Pages**
3. **Connect to Git** → select your `pikol-pipol` repository
4. Build settings:
   - **Framework preset**: None
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. **Environment variables** — add all your `VITE_FIREBASE_*` values here (same as `.env.local`)
6. Click **Save and Deploy**

Cloudflare will build and deploy. Your app is live at `https://pikol-pipol.pages.dev`.

### Option B — Deploy from CLI directly

```bash
npm install -g wrangler
wrangler pages deploy dist --project-name pikol-pipol
```

---

## STEP 11 — Add GitHub Secrets for CI/CD

The project includes `ci.yml` and `deploy.yml` workflows. Add these secrets in:
GitHub repo → Settings → Secrets and variables → Actions → New repository secret

```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
CLOUDFLARE_API_TOKEN        ← from Cloudflare dashboard → My Profile → API Tokens
CLOUDFLARE_ACCOUNT_ID       ← from Cloudflare dashboard → right sidebar
```

After this, every push to `main` will:
1. Run TypeScript check
2. Run ESLint
3. Run all tests
4. Build
5. Deploy to Cloudflare Pages automatically

---

## STEP 12 — First user + admin role

After the app is live, register your own account in the app, then set yourself as admin in Firebase Console:

1. Firebase Console → **Firestore** → players collection
2. Find your document (the UID matches your user)
3. Add field: `role` (string) = `admin`

This unlocks the `/admin` panel in the app.

---

## STEP 13 — (Optional) Native mobile build

See `CAPACITOR_SETUP.md` in the project for the full native guide. Quick version:

```bash
npm run cap:build          # build web + sync to native

# iOS (Mac + Xcode required):
npm run cap:ios            # opens Xcode → Product → Run

# Android (Android Studio required):
npm run cap:android        # opens Android Studio → Run
```

---

## STEP 14 — (Optional) Enable FCM push notifications

1. Firebase Console → Project Settings → Cloud Messaging → **Web Push certificates**
2. Click **Generate key pair** → copy the VAPID key
3. Add to `.env.local`: `VITE_FIREBASE_VAPID_KEY=your_key`
4. Add to Cloudflare Pages environment variables as well
5. Redeploy

Users will be prompted to allow notifications on first Settings page visit.

---

## Verification checklist

After deploying, run through this in your browser:

- [ ] `/login` — email sign in works
- [ ] `/register` — creates account, shows onboarding
- [ ] `/onboarding` — completes, lands on Home
- [ ] `/` — Home loads, stats show
- [ ] `/scoreboard` — can start and score a match
- [ ] `/courts` — Leaflet map loads, check-in works
- [ ] `/schedule` — matches load, can create new
- [ ] `/tournaments` — bracket renders, can register
- [ ] `/feed` — posts load, can like and post
- [ ] `/profile` — stats and rating history show
- [ ] `/search` — finds players and courts
- [ ] `/notifications` — shows mock notifications
- [ ] `/settings` — language toggle, dark mode, sign out

---

## Common issues

| Issue | Fix |
|-------|-----|
| White screen on load | Check browser console — usually a missing env var |
| `Firebase: Error (auth/api-key-not-valid)` | Wrong `VITE_FIREBASE_API_KEY` in `.env.local` |
| Firestore permission denied | Run `firebase deploy --only firestore:rules` again |
| Map not loading | Leaflet CSS is loaded from CDN in `index.html` — check network |
| `npm run typecheck` fails | Run `npm install` first, then check the specific error |
| PWA install not showing | Must be served over HTTPS (Cloudflare Pages does this) |
| Real-time not working | Confirm `MOCK_MODE = false` in both real-time hooks |
