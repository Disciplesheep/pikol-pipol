# Pikol Pipol — Claude Code Context

## Project
Full-featured pickleball app. v0.1.0 — complete frontend scaffold, mock data.
Name = Pikol (pickleball) + Pipol (people) — the pickleball community app.

## Stack
| Layer            | Choice                                                |
|------------------|-------------------------------------------------------|
| UI               | React 18 + TypeScript strict                          |
| Build            | Vite 5 (`@/` → `src/`)                              |
| Routing          | React Router v6 (lazy, protected, guest, admin)      |
| State            | Zustand 4 (auth, match, ui, theme)                   |
| Server state     | TanStack Query 5 (queries + mutations + infinite)    |
| Styling          | Tailwind CSS 3 + dark: tokens                        |
| Maps             | Leaflet + react-leaflet                              |
| Backend          | Firebase 10 (Auth + Firestore + Storage)             |
| Native           | Capacitor 6 (iOS + Android)                          |
| PWA              | vite-plugin-pwa (SW + manifest + update prompt)      |
| i18n             | react-i18next (en + fil — all strings translated)    |
| Real-time        | Firestore onSnapshot (MOCK_MODE flag per hook)       |
| Payments         | Stripe + GCash/Maya (backend URL needed)             |
| DUPR             | DUPR API bridge stub (VITE_DUPR_API_KEY needed)      |
| Analytics        | Firebase Analytics (typed helpers)                   |
| Crash reporting  | Sentry (opt-in via VITE_SENTRY_DSN)                 |
| Testing          | Vitest 2 + RTL + jsdom (14 test suites)              |
| CI/CD            | GitHub Actions → Cloudflare Pages                    |

## Pages (21 total)
| Route            | Page             | Notes                                        |
|------------------|------------------|----------------------------------------------|
| /login           | Login            | Email + Google                               |
| /register        | Register         | 2-step, password strength                    |
| /forgot-password | ForgotPassword   |                                              |
| /onboarding      | Onboarding       | 4-step first-run, analytics.onboardingCompleted |
| /                | Home             | Dashboard, real-time live banners            |
| /live            | LiveMatches      | Live scores viewer                           |
| /scoreboard      | Scoreboard       | Side-out scoring + MatchResultCard           |
| /courts          | Courts           | Leaflet map + check-in flow + feed post      |
| /schedule        | Schedule         | List + optimistic NewMatch modal             |
| /schedule/:id    | MatchDetail      | Score + share button + dispute button        |
| /tournaments     | Tournaments      | Brackets + RegisterModal + PaymentSheet      |
| /feed            | Feed             | VirtualList, memoised cards, analytics       |
| /profile         | Profile          | AvatarUpload, useMatchHistory infinite scroll|
| /players/:id     | PlayerProfile    | Any player + challenge + message             |
| /matchmaking     | Matchmaking      | Find players + challenge + view profile link |
| /open-play       | OpenPlay         | Sessions + join/host                         |
| /search          | Search           | Global search + analytics                    |
| /notifications   | Notifications    | Inbox, unread badge in Navbar                |
| /settings        | Settings         | Prefs, dark mode, FCM, language, sign out    |
| /admin           | Admin            | Court + tournament CRUD (AdminRoute)         |
| *                | NotFound         | "Out of Bounds" 404                          |

## Services (8 total)
firebase · auth · players · matches · matchCompletion · analytics · crashReporting · dupr · payments

## Hooks (20 total)
useScorekeeping · useLocalStorage · usePlatform · useHaptics · useNetworkStatus ·
useMatchCompletion · useShare · useShareMatch · useFCM · useLanguage ·
useRealtimeMatch · useRealtimeFeed · useOnboarding · useAvatarUpload ·
useDeepLink · useTheme · useAndroidBack · usePWAUpdate · useUnreadCount · useOnboarding

## Critical rules
- No `any` — use `unknown` and narrow
- Tailwind only — no inline styles except dynamic values
- All types → `src/types/index.ts` (+ `src/types/notifications.ts`)
- Max ~200 lines per component — extract sub-components if larger
- Capacitor plugins: lazy-imported, guarded by `useIsNative()`
- `queryFn` is the mock → Firebase swap point — keep seam clean
- All user-visible strings → `t('key')` via react-i18next
- Every page wrapped in `<RouteErrorBoundary>`
- Modals use `<Modal>` for focus trap + Escape handling
- Mutations use optimistic onMutate / onError rollback pattern

## Mock → Firebase (one function at a time)
```ts
// Before: return MOCK_PLAYERS.sort(...).slice(0, n)
// After:  return getLeaderboard(n)  // @/services/players
```
Add `.env.local` with Firebase keys. Flip `MOCK_MODE = false` in real-time hooks.

## Boot sequence
1. initTheme()           → before paint
2. initAnalytics()       → async
3. initCrashReporting()  → async
4. React render

## Key patterns

### Optimistic mutation
```ts
const { mutate } = useCreateMatch();
// onMutate → adds to cache; onError → rolls back; onSuccess → invalidates
```

### Infinite scroll
```ts
const { data, fetchNextPage, hasNextPage } = useMatchHistory(playerId);
// Profile page: "Load more" button → fetchNextPage()
```

### Court check-in
```ts
// Courts.tsx: tap court → expand → "Check in here"
// Calls analytics.courtViewed() + writes to Firestore feed (TODO)
```

### Admin access
```ts
// Set player.role = 'admin' in Firebase Console
// AdminRoute checks this before rendering /admin
```

### DUPR sync
```ts
import { submitMatchToDUPR, internalToDUPRApprox } from '@/services/dupr';
// Add VITE_DUPR_API_KEY to .env.local to activate
```

## Commands
```bash
npm install             # install all deps
npm run dev             # → localhost:5173
npm run build           # tsc + vite build
npm run typecheck       # TS check only
npm run lint            # ESLint
npm run test            # Vitest watch
npm run test:run        # single run
npm run test:coverage   # with thresholds
npm run cap:build       # build + cap sync
npm run cap:ios         # open Xcode
npm run cap:android     # open Android Studio
```

## 8-step checklist
1. Types       → `src/types/index.ts`
2. Mock data   → `src/data/`
3. i18n keys   → `src/i18n/locales/en.json` + `fil.json`
4. Service     → `src/services/`
5. Query hook  → `src/queries/` (with optimistic updates)
6. Store slice → `src/store/` (if global state needed)
7. Page        → `src/pages/` (wrap in `<RouteErrorBoundary>`)
8. Route + Nav → `src/App.tsx` + `src/components/layout/Navbar.tsx`

## .env.local keys
```
VITE_FIREBASE_*         Firebase project (required to go live)
VITE_FIREBASE_VAPID_KEY FCM web push
VITE_SENTRY_DSN         Crash reporting
VITE_STRIPE_*           Card payments
VITE_PAYMENT_BACKEND_URL Backend for GCash/Maya/Stripe
VITE_DUPR_API_KEY       DUPR rating sync
VITE_ENABLE_ANALYTICS   'true' to activate Firebase Analytics
VITE_USE_EMULATOR       'true' for local Firebase emulators
VITE_DEFAULT_LOCALE     'en' or 'fil'
```
