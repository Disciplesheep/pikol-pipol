# Pikol Pipol — Terminal Deployment Guide
# From zip file to live production app

---

## WHAT REQUIRES THE BROWSER (one-time only)

Everything below is terminal-only EXCEPT these three setup tasks:

| Service | What you need the browser for |
|---|---|
| **Firebase** | Create project, enable Auth/Firestore/Storage, copy config keys (Step 4) |
| **GitHub** | Authorize `gh auth login` — opens a tab, you click Authorize, done (Step 10b) |
| **Cloudflare** | Copy Account ID + generate API Token (Step 11a) |

After those one-time steps, every future deploy is `git push origin main`. That's it.

---

## PREREQUISITES — install these first if not already present

```powershell
# Check if Node.js 20+ is installed
node -v
# If not installed: https://nodejs.org (download LTS)

# Check if Git is installed
git --version
# If not installed: https://git-scm.com/download/win

# Check if GitHub CLI is installed
gh --version
# If not installed: https://cli.github.com → Download for Windows

# Check if Firebase CLI is installed
firebase --version
# If not installed:
npm install -g firebase-tools

# Check if Cloudflare Wrangler is installed
wrangler --version
# If not installed:
npm install -g wrangler
```

---

## STEP 1 — Extract the zip

```powershell
# Navigate to where you want the project
cd C:\Users\YourName\Documents\GitHub

# Extract (PowerShell built-in)
Expand-Archive -Path "$HOME\Downloads\pikol-pipol.zip" -DestinationPath "."

# Enter the project folder
cd pikol-pipol

# Confirm you're in the right place
ls
# Should show: src/ public/ package.json CLAUDE.md README.md etc.
```

---

## STEP 2 — Install dependencies

```powershell
npm install
# Takes 1-3 minutes on first run
# Expected output ends with: "added X packages"
```

---

## STEP 3 — Verify typecheck passes

```powershell
npm run typecheck
# Expected output: (nothing — silence means 0 errors)
# If you see errors, run: npm install  (again, in case packages were incomplete)
```

---

## STEP 4 — Create your Firebase project

Open your browser and go to https://console.firebase.google.com

```
1. Click "Add project"
2. Name: pikol-pipol
3. Disable Google Analytics for now → Continue
4. Click "Create project" → Continue
```

**Enable Authentication:**
```
Firebase Console → Build → Authentication → Get started
→ Sign-in method → Email/Password → Enable → Save
→ Sign-in method → Google → Enable → enter support email → Save
```

**Enable Firestore:**
```
Firebase Console → Build → Firestore Database → Create database
→ Start in test mode → Next
→ Region: asia-southeast1 (Singapore — closest to PH) → Enable
```

**Enable Storage:**
```
Firebase Console → Build → Storage → Get started → Next → Done
```

**Get your web config:**
```
Firebase Console → Project Overview (home icon)
→ Click </> (web app icon)
→ App nickname: pikol-pipol-web → Register app
→ Copy the firebaseConfig object — you need these 6-7 values
```

---

## STEP 5 — Create .env.local

```powershell
# Create the file (PowerShell)
New-Item .env.local -ItemType File

# Open it in Notepad
notepad .env.local
```

Paste this into Notepad and fill in YOUR values from Firebase:

```
VITE_FIREBASE_API_KEY=AIzaSy_YOUR_KEY_HERE
VITE_FIREBASE_AUTH_DOMAIN=pikol-pipol-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=pikol-pipol-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=pikol-pipol-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456

VITE_ENABLE_ANALYTICS=false
VITE_USE_EMULATOR=false
VITE_DEFAULT_LOCALE=en

VITE_FIREBASE_MEASUREMENT_ID=
VITE_FIREBASE_VAPID_KEY=
VITE_SENTRY_DSN=
VITE_STRIPE_PUBLISHABLE_KEY=
VITE_PAYMENT_BACKEND_URL=
VITE_DUPR_API_KEY=
```

Save and close Notepad.

---

## STEP 6 — Enable real-time Firebase (flip mock mode off)

```powershell
# Open useRealtimeMatch.ts in your editor
notepad src\hooks\useRealtimeMatch.ts
```

Find line 10:
```ts
const MOCK_MODE = true;
```
Change to:
```ts
const MOCK_MODE = false;
```
Save.

```powershell
notepad src\hooks\useRealtimeFeed.ts
```
Same change: `const MOCK_MODE = true;` → `const MOCK_MODE = false;`
Save.

---

## STEP 7 — Deploy Firestore rules and indexes

```powershell
# Login to Firebase
firebase login
# Opens browser → sign in with your Google account

# Link this project to Firebase
firebase use --add
# Select your pikol-pipol project
# Give it an alias: default

# Deploy rules and indexes
firebase deploy --only firestore:rules,firestore:indexes
# Expected: "Deploy complete!"
```

---

## STEP 8 — Generate PWA icons

```powershell
# Install the icon generator (one-time)
npm install -D sharp

# Generate all icon sizes from the SVG
node scripts/generate-icons.js
# Expected: "Generated icon-192.png", "Generated icon-512.png" etc.
```

---

## STEP 9 — Production build

```powershell
npm run build
# Runs TypeScript compiler + Vite bundler
# Expected: output in dist/ folder
# Takes 30-60 seconds

# Preview locally before deploying
npm run preview
# Opens at http://localhost:4173
# Test: sign up, go through onboarding, score a match
# Ctrl+C to stop
```

---

## STEP 10 — Push to GitHub

### 10a — Install GitHub CLI (one-time)

```powershell
# Check if already installed
gh --version

# If not installed, download from:
# https://cli.github.com  → click "Download for Windows"
# Run the installer, then restart your terminal
```

### 10b — Authenticate GitHub CLI (one-time, opens browser once)

```powershell
gh auth login
# Prompts:
#   What account do you want to log into? → GitHub.com
#   What is your preferred protocol?      → HTTPS
#   Authenticate Git with your credentials? → Yes
#   How would you like to authenticate?   → Login with a web browser
# → Copies a one-time code, opens browser → paste the code → Authorize
# → Done. Browser closes. Back to terminal.
```

### 10c — Initialise git and create the GitHub repo

```powershell
# Initialise git (skip if already a git repo)
git init
git branch -M main

# Add all files
git add .
git commit -m "Initial commit — Pikol Pipol v0.1.0"

# Create GitHub repo AND push — all in one command
gh repo create pikol-pipol --public --source=. --remote=origin --push
# Expected output:
#   ✓ Created repository YOUR_USERNAME/pikol-pipol on GitHub
#   ✓ Added remote origin
#   ✓ Pushed commits to github.com/YOUR_USERNAME/pikol-pipol
```

---

## STEP 11 — Deploy to Cloudflare Pages

### 11a — Get your Cloudflare credentials (browser required — one-time)

**Account ID:**
```
https://dash.cloudflare.com → any page → right sidebar → copy Account ID
```

**API Token:**
```
https://dash.cloudflare.com/profile/api-tokens
→ Create Token
→ Use template: "Edit Cloudflare Workers"
→ Account Resources: Include → your account
→ Zone Resources: All zones
→ Continue to Summary → Create Token
→ COPY THE TOKEN NOW — it only shows once
```

### 11b — Authenticate Wrangler CLI (one-time, opens browser once)

```powershell
# Install Wrangler if not already installed
npm install -g wrangler

# Login
wrangler login
# Opens browser → Authorize Wrangler → browser closes → back to terminal
```

### 11c — Create the Cloudflare Pages project (first time only)

```powershell
wrangler pages project create pikol-pipol
# Prompts:
#   Production branch: main
# Expected: "Successfully created the 'pikol-pipol' project"
```

### 11d — Deploy from terminal

```powershell
# Make sure you've run npm run build first (Step 9)
wrangler pages deploy dist --project-name pikol-pipol
# Expected output:
#   ✨ Uploading... (100%)
#   ✨ Deployment complete!
#   → https://pikol-pipol.pages.dev
```

---

## STEP 12 — Add GitHub Secrets for auto-deploy CI/CD

Every push to `main` will now auto-build and deploy via GitHub Actions.
Add all secrets using the `gh` CLI — no browser needed:

```powershell
# Firebase secrets — paste each value when prompted
gh secret set VITE_FIREBASE_API_KEY
gh secret set VITE_FIREBASE_AUTH_DOMAIN
gh secret set VITE_FIREBASE_PROJECT_ID
gh secret set VITE_FIREBASE_STORAGE_BUCKET
gh secret set VITE_FIREBASE_MESSAGING_SENDER_ID
gh secret set VITE_FIREBASE_APP_ID

# Cloudflare secrets (from Step 11a)
gh secret set CLOUDFLARE_API_TOKEN
gh secret set CLOUDFLARE_ACCOUNT_ID
```

Each command prompts: `? Paste your secret` — paste the value, press Enter.

Verify all secrets are set:
```powershell
gh secret list
# Should show all 8 secrets with their last-updated date
```

From now on, every `git push origin main` triggers a full build and deploy automatically.
Watch it run:
```powershell
gh run watch
# Shows live GitHub Actions progress in terminal
```

---

## STEP 13 — Set yourself as admin

```powershell
# 1. Open your deployed app and create an account
# 2. Go to Firebase Console → Firestore → players collection
# 3. Find your document (UID = same as Firebase Auth UID)
#    To find your UID: Firebase Console → Authentication → Users → copy your UID
# 4. Click your player document → Add field:
#      Field name:  role
#      Type:        string
#      Value:       admin
# 5. Save
# Now /admin route is unlocked in the app
```

---

## STEP 14 — Verify everything works

Open your live URL and check each route:

```
✅ /login          → sign in works
✅ /register       → creates account, goes to onboarding
✅ /onboarding     → 4 steps complete, lands on home
✅ /               → home dashboard loads
✅ /scoreboard     → can start match, score points, save result
✅ /courts         → map loads, check-in works
✅ /schedule       → matches show, can create new
✅ /tournaments    → bracket shows, can register
✅ /feed           → posts load, can like and post
✅ /profile        → your stats and leaderboard show
✅ /players/:id    → clicking leaderboard row shows player profile
✅ /search         → finds players/courts/tournaments
✅ /notifications  → inbox shows
✅ /settings       → language toggle, sign out work
✅ /admin          → court/tournament management (admin only)
```

---

## TROUBLESHOOTING

```
ERROR: White screen on load
FIX:   Open browser DevTools → Console → look for the error
       Usually a missing VITE_FIREBASE_* env var in Cloudflare

ERROR: Firebase: Error (auth/api-key-not-valid)
FIX:   Wrong VITE_FIREBASE_API_KEY — copy it again from Firebase Console

ERROR: FirebaseError: Missing or insufficient permissions
FIX:   Run: firebase deploy --only firestore:rules

ERROR: npm run typecheck shows errors
FIX:   Run: npm install  (re-downloads any missing packages)

ERROR: npm run build fails with "vite not found"
FIX:   Run: npm install  then: npm run build

ERROR: Map not loading
FIX:   Leaflet CSS loads from CDN in index.html — check your internet
       Also check browser console for CSP (Content Security Policy) errors

ERROR: Real-time scores not working
FIX:   Confirm MOCK_MODE = false in useRealtimeMatch.ts and useRealtimeFeed.ts
       Confirm Firebase project is in the right region

ERROR: git push fails (authentication)
FIX:   Use GitHub CLI: gh auth login
       Or create a Personal Access Token: GitHub → Settings → Developer settings → PAT
```

---

## QUICK REFERENCE — daily commands

```powershell
# Start development server
npm run dev

# Check for TypeScript errors
npm run typecheck

# Run tests
npm run test:run

# Build for production
npm run build

# Deploy manually (after npm run build)
wrangler pages deploy dist --project-name pikol-pipol

# Deploy Firestore rules after editing firestore.rules
firebase deploy --only firestore:rules

# Deploy Firestore indexes after editing firestore.indexes.json
firebase deploy --only firestore:indexes
```

