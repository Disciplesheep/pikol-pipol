# Pikol Pipol — Complete Setup Guide
# Every command. Every click. Nothing assumed.

---

## PART 0 — Install the tools (do this once)

### 0.1 Node.js

Open PowerShell and check:
```powershell
node -v
```
If you see `v20.x.x` or higher — skip to 0.2.
If you get an error — download and install from https://nodejs.org (click "LTS" button).
After installing, close and reopen PowerShell, then run `node -v` again to confirm.

### 0.2 Git

```powershell
git --version
```
If you get an error — download from https://git-scm.com/download/win and install with all defaults.
Close and reopen PowerShell, run `git --version` again.

### 0.3 VS Code (recommended editor)

Download from https://code.visualstudio.com if not installed.

### 0.4 Firebase CLI

```powershell
npm install -g firebase-tools
firebase --version
# Should print something like: 13.x.x
```

### 0.5 GitHub account

Go to https://github.com and create a free account if you don't have one.

### 0.6 Cloudflare account

Go to https://cloudflare.com, click "Sign Up", create a free account.

---

## PART 1 — Set up the project

### 1.1 Extract the zip

```powershell
# Change this path to wherever you downloaded the zip
cd "C:\Users\Reynold Viernes\Documents\GitHub"

# Extract
Expand-Archive -Path "$HOME\Downloads\pikol-pipol.zip" -DestinationPath "."

# Enter the folder
cd pikol-pipol

# Verify you're in the right place — you should see these files
ls
# Should show: src  public  package.json  CLAUDE.md  README.md  vite.config.ts  etc.
```

### 1.2 Install packages

```powershell
npm install
# Takes 1–3 minutes. Normal to see warnings — ignore them.
# Done when you see: "added X packages"
```

### 1.3 Verify typecheck passes

```powershell
npm run typecheck
# If it prints NOTHING → perfect, 0 errors.
# If it prints errors → run npm install again, then retry.
```

### 1.4 Open in VS Code

```powershell
code .
# Opens the whole project in VS Code
```

---

## PART 2 — Create your Firebase project

### 2.1 Create the project

1. Go to https://console.firebase.google.com
2. Click **Add project**
3. Project name: `pikol-pipol` → Continue
4. Toggle **off** Google Analytics → Continue
5. Click **Create project** → wait 10 seconds → Continue

### 2.2 Enable Email/Password login

1. Left sidebar → **Build** → **Authentication**
2. Click **Get started**
3. Click **Email/Password**
4. Toggle **Enable** → **Save**

### 2.3 Enable Google login

1. Still in Authentication → **Sign-in method**
2. Click **Google**
3. Toggle **Enable**
4. Enter your email as "Support email"
5. Click **Save**

### 2.4 Create Firestore database

1. Left sidebar → **Build** → **Firestore Database**
2. Click **Create database**
3. Select **Start in test mode** → **Next**
4. Location dropdown → select **asia-southeast1** (Singapore — closest to Philippines)
5. Click **Enable** → wait for it to finish

### 2.5 Enable Storage

1. Left sidebar → **Build** → **Storage**
2. Click **Get started** → **Next** → **Done**

### 2.6 Get your web app config

1. Click the **gear icon** (top left, next to "Project Overview")
2. Click **Project settings**
3. Scroll down to **Your apps**
4. Click the **</>** (web) icon
5. App nickname: `pikol-pipol-web`
6. Leave "Firebase Hosting" checkbox **unchecked**
7. Click **Register app**
8. You will see a code block like this — **copy these exact values**:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "pikol-pipol-xxxxx.firebaseapp.com",
  projectId: "pikol-pipol-xxxxx",
  storageBucket: "pikol-pipol-xxxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

9. Click **Continue to console**

---

## PART 3 — Configure your environment

### 3.1 Create .env.local

In PowerShell (inside the pikol-pipol folder):

```powershell
# This creates a blank .env.local file and opens it in VS Code
New-Item .env.local
code .env.local
```

In VS Code, paste this — replacing every value after `=` with your Firebase values:

```
VITE_FIREBASE_API_KEY=AIzaSy_PASTE_YOUR_VALUE_HERE
VITE_FIREBASE_AUTH_DOMAIN=pikol-pipol-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=pikol-pipol-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=pikol-pipol-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef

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

Press **Ctrl+S** to save.

### 3.2 Turn off mock data (use real Firebase)

In VS Code, press **Ctrl+P** and type: `useRealtimeMatch.ts` → press Enter

Find this line (around line 10):
```ts
const MOCK_MODE = true;
```
Change `true` to `false`:
```ts
const MOCK_MODE = false;
```
Press **Ctrl+S**.

Press **Ctrl+P** and type: `useRealtimeFeed.ts` → press Enter

Same change: `const MOCK_MODE = true;` → `const MOCK_MODE = false;`

Press **Ctrl+S**.

---

## PART 4 — Firebase rules and indexes

### 4.1 Log in to Firebase

```powershell
firebase login
# Opens your browser — sign in with the same Google account you used for Firebase
# When done, browser shows "Firebase CLI Login Successful"
# Return to PowerShell
```

### 4.2 Initialise Firebase in the project

```powershell
firebase init firestore
```

Answer each prompt:
```
? Which Firebase project do you want to associate as default?
  → Use arrow keys to select: pikol-pipol-xxxxx → press Enter

? What file should be used for Firestore Rules?
  → firestore.rules already exists — press Enter (keep default)

? What file should be used for Firestore indexes?
  → firestore.indexes.json already exists — press Enter (keep default)
```

This creates `firebase.json` in your project.

### 4.3 Deploy the rules

```powershell
firebase deploy --only firestore:rules,firestore:indexes
# Expected output ends with: "Deploy complete!"
# Takes about 30 seconds
```

---

## PART 5 — Build and test locally

### 5.1 Generate PWA icons

```powershell
# Install the icon generator
npm install -D sharp

# Run the icon generator
node scripts/generate-icons.js
# Expected: "Generated icon-192.png", "Generated icon-512.png", etc.
# If you see an error about "sharp not found" — run: npm install  then try again
```

### 5.2 Build for production

```powershell
npm run build
# Expected output: ends with "dist/ built in X.Xs"
# If you see errors — read the error message and check:
#   - Is .env.local saved correctly?
#   - Did npm install complete?
```

### 5.3 Test locally before deploying

```powershell
npm run preview
# Opens at http://localhost:4173
```

Open http://localhost:4173 in your browser.
Test these:
- Can you see the home page?
- Can you click Sign Up and create an account?
- Does onboarding appear after sign up?

When done testing, press **Ctrl+C** in PowerShell to stop the preview server.

---

## PART 6 — Push to GitHub

### 6.1 Create a GitHub repository

1. Go to https://github.com/new
2. Repository name: `pikol-pipol`
3. Keep it **Private** (recommended) or Public
4. **Do NOT** check "Add a README file"
5. Click **Create repository**
6. Copy the URL shown — it looks like: `https://github.com/ReynoldViernes/pikol-pipol.git`

### 6.2 Create a GitHub Personal Access Token (needed for pushing)

1. Go to https://github.com/settings/tokens
2. Click **Generate new token** → **Generate new token (classic)**
3. Note: `pikol-pipol deploy`
4. Expiration: 90 days
5. Check the box: **repo** (full control of private repos)
6. Click **Generate token**
7. **Copy the token now** — you won't see it again. It starts with `ghp_...`
8. Save it somewhere safe (Notepad, password manager)

### 6.3 Push the code

```powershell
# Inside the pikol-pipol folder:
git init
git branch -M main
git add .
git commit -m "Initial commit — Pikol Pipol v0.1.0"
git remote add origin https://github.com/ReynoldViernes/pikol-pipol.git

git push -u origin main
```

When it asks for credentials:
```
Username: ReynoldViernes
Password: ghp_your_token_here    ← paste the token, NOT your GitHub password
```

If successful, you see: `Branch 'main' set up to track remote branch 'main' from 'origin'`

---

## PART 7 — Deploy to Cloudflare Pages

### 7.1 Create a Cloudflare Pages project

1. Go to https://dash.cloudflare.com
2. Left sidebar → **Workers & Pages**
3. Click **Create application**
4. Click **Pages** tab
5. Click **Connect to Git**
6. Click **Connect GitHub** → Authorize Cloudflare on GitHub (follow the prompts)
7. Select your **pikol-pipol** repository
8. Click **Begin setup**

### 7.2 Configure the build

Fill in these exact settings:

```
Project name:            pikol-pipol
Production branch:       main
Framework preset:        None
Build command:           npm run build
Build output directory:  dist
Root directory:          /  (leave blank)
```

### 7.3 Add environment variables

Scroll down to **Environment variables** and add each one:

```
Variable name                      Value
─────────────────────────────────────────────────────────
VITE_FIREBASE_API_KEY              AIzaSy_your_value
VITE_FIREBASE_AUTH_DOMAIN          pikol-pipol-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID           pikol-pipol-xxxxx
VITE_FIREBASE_STORAGE_BUCKET       pikol-pipol-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID  123456789
VITE_FIREBASE_APP_ID               1:123456789:web:abcdef
VITE_ENABLE_ANALYTICS              false
VITE_USE_EMULATOR                  false
VITE_DEFAULT_LOCALE                en
```

### 7.4 Deploy

1. Click **Save and Deploy**
2. Watch the build log — takes 2–4 minutes
3. When done you see: **"Success"** with a URL like `https://pikol-pipol.pages.dev`
4. Click the URL — your app is live

---

## PART 8 — Post-deploy setup

### 8.1 Fix Firebase authorized domains

After deploying, Firebase needs to know your Cloudflare domain:

1. Firebase Console → Authentication → **Settings** tab
2. Scroll to **Authorized domains**
3. Click **Add domain**
4. Enter: `pikol-pipol.pages.dev`
5. Click **Add**

### 8.2 Set yourself as admin

1. Open your live app → sign up for an account
2. Firebase Console → Authentication → **Users**
3. Copy your **User UID** (the long string in the UID column)
4. Firebase Console → Firestore → **players** collection
5. Find the document with your UID → click it
6. Click **Add field**:
   - Field: `role`
   - Type: `string`
   - Value: `admin`
7. Click **Update**

Now `/admin` is unlocked in your app.

---

## PART 9 — Auto-deploy on every push (optional but recommended)

After this, every `git push` auto-deploys to Cloudflare.

### 9.1 Get your Cloudflare API Token

1. https://dash.cloudflare.com → top right avatar → **My Profile**
2. **API Tokens** tab → **Create Token**
3. Use template: **Edit Cloudflare Workers**
4. Click **Continue to summary** → **Create Token**
5. Copy the token (starts with a long random string)

### 9.2 Get your Cloudflare Account ID

1. https://dash.cloudflare.com
2. Right sidebar → copy the **Account ID** value

### 9.3 Add secrets to GitHub

Go to your GitHub repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Add these one at a time:
```
Name: VITE_FIREBASE_API_KEY           Value: your value
Name: VITE_FIREBASE_AUTH_DOMAIN       Value: your value
Name: VITE_FIREBASE_PROJECT_ID        Value: your value
Name: VITE_FIREBASE_STORAGE_BUCKET    Value: your value
Name: VITE_FIREBASE_MESSAGING_SENDER_ID  Value: your value
Name: VITE_FIREBASE_APP_ID            Value: your value
Name: CLOUDFLARE_API_TOKEN            Value: the token from 9.1
Name: CLOUDFLARE_ACCOUNT_ID           Value: the ID from 9.2
```

Now every `git push` → GitHub Actions runs → Cloudflare deploys automatically.

---

## PART 10 — Verify everything works

Open your live URL and go through this checklist:

```
Page              What to check
─────────────────────────────────────────────────────────────────
/login            Type email + password → Sign In works
/register         Fill form → creates account → onboarding appears
/onboarding       Complete 4 steps → lands on Home
/                 Stats show, Quick Actions visible
/scoreboard       Start match → tap +1 → score goes up
/courts           Map loads, courts listed, tap one → Check In button
/schedule         Matches listed, + New Match → creates match
/tournaments      Bracket shows, Register button works
/feed             Posts load, tap heart → likes
/profile          Your rating and leaderboard show
/players/:id      Tap leaderboard row → player profile opens
/search           Type a name → results appear
/notifications    Notifications listed
/settings         Language switch works, Sign Out works
/admin            Court/tournament list (admin only)
```

---

## TROUBLESHOOTING

```
Problem: npm install shows red errors
Fix:     Delete node_modules folder, then: npm install
         PowerShell: Remove-Item node_modules -Recurse -Force

Problem: White screen after deploy
Fix:     Open browser DevTools (F12) → Console tab → read the error
         Most common: missing env var in Cloudflare → go back to Step 7.3

Problem: "Firebase: Error (auth/api-key-not-valid)"
Fix:     Your VITE_FIREBASE_API_KEY is wrong → copy it again from Firebase Console

Problem: "Missing or insufficient permissions" in the app
Fix:     Run: firebase deploy --only firestore:rules

Problem: Map shows grey tiles / won't load
Fix:     Check your internet connection
         Also check browser console for blocked requests

Problem: git push asks for username/password repeatedly
Fix:     Install GitHub CLI: https://cli.github.com
         Then run: gh auth login

Problem: "Could not read from remote repository" on git push
Fix:     Confirm the remote URL is correct:
         git remote -v
         Should show: https://github.com/ReynoldViernes/pikol-pipol.git

Problem: Real-time scores not updating
Fix:     Confirm MOCK_MODE = false in both real-time hook files (Step 3.2)

Problem: Build fails with "out of memory"
Fix:     npm run build -- --max-old-space-size=4096
```

---

## DAILY COMMANDS after setup is done

```powershell
# Work on the app locally
npm run dev              # starts at http://localhost:5173

# Check for TypeScript errors
npm run typecheck

# Run tests
npm run test:run

# Deploy a change
git add .
git commit -m "describe what you changed"
git push                 # auto-deploys if GitHub Actions is set up
                         # OR manually: npm run build → wrangler pages deploy dist --project-name pikol-pipol

# Update Firestore rules after editing firestore.rules
firebase deploy --only firestore:rules
```

