import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId:    'com.pikolpipol.app',
  appName:  'Pikol Pipol',
  webDir:   'dist',

  // ── iOS ─────────────────────────────────────────────────────────────────
  ios: {
    contentInset:      'automatic',
    backgroundColor:   '#1b4332',
    scrollEnabled:     false,         // native scroll only
    allowsLinkPreview: false,
  },

  // ── Android ─────────────────────────────────────────────────────────────
  android: {
    backgroundColor: '#1b4332',
  },

  // ── Plugins ─────────────────────────────────────────────────────────────
  plugins: {
    SplashScreen: {
      launchShowDuration:       2000,
      launchAutoHide:           true,
      backgroundColor:          '#1b4332',
      androidSplashResourceName: 'splash',
      showSpinner:              false,
    },
    StatusBar: {
      style:           'DARK',
      backgroundColor: '#1b4332',
    },
  },

  // ── Dev server (for `npx cap run` pointing at local Vite) ───────────────
  // Uncomment when running on a physical device:
  // server: {
  //   url: 'http://YOUR_LOCAL_IP:5173',
  //   cleartext: true,
  // },
};

export default config;
