# 🏓 Pikol Pipol

> The all-in-one pickleball app for players, clubs, and organizers.

The name Pikol Pipol means the pickleball people — built for players, clubs, and organizers.

---

## Quick Start

```bash
npm install
npm run dev        # → http://localhost:5173
npm run build      # production build
npm run typecheck  # TypeScript check (no emit)
npm run lint       # ESLint
```

---

## Features (v0.1.0)

| Feature | Page | Notes |
|---------|------|-------|
| 🏠 Dashboard | `/` | Live match banner, stats, quick actions |
| 🎯 Live Scorekeeping | `/scoreboard` | Side-out scoring, undo, server tracking |
| 📅 Match Scheduling | `/schedule` | Create, filter upcoming/completed |
| 🏆 Tournament Brackets | `/tournaments` | Single-elim with seeded matchups |
| 🗺️ Court Finder | `/courts` | Leaflet map, filterable list |
| 👥 Social Feed | `/feed` | Like, post, match results |
| 📊 Player Stats | `/profile` | Elo rating, history, leaderboard |

> All data is mock (`src/data/mock*.ts`). See **CLAUDE.md** for the backend roadmap.

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| UI | React 18 + TypeScript (strict) |
| Build | Vite 5 (`@/` → `src/` alias) |
| Routing | React Router v6 (lazy-loaded pages) |
| Styling | Tailwind CSS 3 (custom brand tokens) |
| Maps | Leaflet + react-leaflet (no API key) |
| Icons | lucide-react |

---

## Project Structure

```
pikol-pipol/
├── CLAUDE.md                  ← AI context (start here with Claude Code)
├── public/
│   └── paddle.svg             ← App favicon
├── src/
│   ├── vite-env.d.ts          ← Vite env types
│   ├── main.tsx               ← Entry point
│   ├── App.tsx                ← Router + lazy page imports
│   ├── index.css              ← Tailwind directives + font utilities
│   │
│   ├── types/index.ts         ← ALL shared TypeScript interfaces
│   │
│   ├── data/                  ← Mock data (replace with API layer)
│   │   ├── mockPlayers.ts
│   │   ├── mockCourts.ts
│   │   ├── mockMatches.ts
│   │   ├── mockTournaments.ts
│   │   ├── mockFeed.ts
│   │   └── index.ts           ← Barrel export
│   │
│   ├── utils/
│   │   ├── rating.ts          ← Internal Elo system (2.0–8.0 scale)
│   │   ├── bracket.ts         ← Bracket generation helpers
│   │   ├── date.ts            ← Date formatting
│   │   └── cn.ts              ← clsx helper
│   │
│   ├── hooks/
│   │   ├── useScorekeeping.ts ← Pickleball scoring logic
│   │   ├── useLocalStorage.ts
│   │   └── index.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx     ← Desktop sidebar + mobile bottom bar
│   │   │   ├── Layout.tsx
│   │   │   └── index.ts
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx       ← Card, Badge, Avatar, StatCard
│   │       ├── EmptyState.tsx
│   │       └── index.ts
│   │
│   └── pages/
│       ├── Home.tsx
│       ├── Scoreboard.tsx
│       ├── Courts.tsx
│       ├── Schedule.tsx
│       ├── Tournaments.tsx
│       ├── Feed.tsx
│       ├── Profile.tsx
│       └── NotFound.tsx       ← "Out of Bounds" 404 page
│
├── .claude/
│   └── memory/
│       ├── global.md          ← Claude Code project memory
│       └── patterns.md        ← Component & routing patterns
│
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── .eslintrc.cjs
└── .gitignore
```

---

## Scoring Rules

Pikol Pipol implements **official pickleball side-out scoring**:

- Only the **serving team** scores points
- **Side-out**: receiving team wins rally → they become server, no point awarded
- Score announced as: `serving – receiving – server#`
- First serve starts at **server 2** (prevents double-serve advantage)
- Default: win at **11**, win by **2** (configurable: 11 / 15 / 21)

---

## Internal Rating System

Elo-inspired, scaled **2.0 → 8.0** (mirrors DUPR range):

| Range | Level |
|-------|-------|
| 2.0 – 2.9 | Beginner |
| 3.0 – 3.9 | Intermediate |
| 4.0 – 4.9 | Advanced |
| 5.0 – 6.4 | Expert |
| 6.5 – 8.0 | Pro |

New players start at **3.5**. K-factor decreases with experience:
- < 10 matches: `0.5` (volatile, fast learning)
- < 30 matches: `0.3`
- 30+ matches: `0.2` (stable)

---

## Design Tokens

```
brand-700  #1b4332  — Primary dark green (sidebar, CTAs)
brand-400  #52b788  — Accent green
court-300  #f4a261  — Amber (serving indicator, live badge)
surface-bg #f8faf8  — Page background
```

Fonts: **Playfair Display** (headings) · **DM Sans** (body) · **JetBrains Mono** (numbers/code)

---

## Roadmap (v0.2.0)

- [ ] Firebase / Supabase backend + auth
- [ ] Profile photos + avatar upload
- [ ] Real-time live scores (Firestore listeners / WebSocket)
- [ ] DUPR API bridge (sync internal rating ↔ official DUPR)
- [ ] Push notifications for match reminders
- [ ] Payment integration (Stripe + GCash) for tournaments
- [ ] PWA manifest + service worker (offline, home screen install)
- [ ] Apple Watch / wearable support

---

*Built for the pickleball community 🏓*
