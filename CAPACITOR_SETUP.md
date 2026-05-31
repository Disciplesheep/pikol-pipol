# Capacitor Native Setup — Pikol Pipol

## Prerequisites
```bash
npm install -g @capacitor/cli
# Xcode 15+ (iOS)
# Android Studio Hedgehog+ (Android)
```

## First-time setup

### 1. Build the web app
```bash
npm run build
```

### 2. Add native platforms
```bash
npx cap add ios
npx cap add android
```

### 3. Sync web assets to native
```bash
npx cap sync
# or: npm run cap:sync
```

### 4. Open in Xcode / Android Studio
```bash
npm run cap:ios        # Opens Xcode
npm run cap:android    # Opens Android Studio
```

## Daily workflow
```bash
# After any code change:
npm run cap:build       # build + sync in one command

# Live reload on device (set server.url in capacitor.config.ts first):
npx cap run ios --livereload --external
npx cap run android --livereload --external
```

## Icons & Splash Screens

### Generate PNG icons from SVG
```bash
npm install -D sharp
node scripts/generate-icons.js
```

### iOS icons
Copy `public/icons/icon-*.png` into `ios/App/App/Assets.xcassets/AppIcon.appiconset/`

### Android icons
Use Android Studio → res/mipmap-* folders, or use the Image Asset Studio tool.

### Splash screens
Use `@capacitor/assets` for automated generation:
```bash
npm install -D @capacitor/assets
npx capacitor-assets generate
```

## Plugin usage in code

All Capacitor plugins are imported lazily and guarded by `useIsNative()`:

```tsx
import { useHaptics } from '@/hooks/useHaptics';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';

function ScoreButton() {
  const { impact } = useHaptics();

  return (
    <button onClick={() => {
      impact('medium');   // native haptic; no-op on web
      awardPoint(team);
    }}>
      +1
    </button>
  );
}
```

## Plugins included

| Plugin | Purpose |
|--------|---------|
| `@capacitor/haptics` | Haptic feedback on point scored |
| `@capacitor/network` | Online/offline detection |
| `@capacitor/status-bar` | Brand-green status bar on iOS/Android |
| `@capacitor/splash-screen` | Controlled splash hide after app shell renders |
| `@capacitor/app` | Back button handling on Android |

## App Store / Play Store checklist
- [ ] Icons in all required sizes (use `scripts/generate-icons.js`)
- [ ] Splash screen assets
- [ ] `capacitor.config.ts` → correct `appId` (reverse domain: `com.yourname.pikolpipol`)
- [ ] Signing credentials in Xcode / Android Studio
- [ ] Privacy policy URL (required for App Store)
- [ ] iOS: `NSLocationWhenInUseUsageDescription` in `Info.plist` (for court finder map)
