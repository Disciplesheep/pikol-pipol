import { useCallback } from 'react';
import { useIsNative } from './usePlatform';

export interface ShareData {
  title:  string;
  text:   string;
  url?:   string;
}

/**
 * Cross-platform share hook.
 * - Native (Capacitor): uses @capacitor/share for native share sheet
 * - Web:               uses navigator.share (Web Share API)
 * - Fallback:          copies text to clipboard + toast
 */
export function useShare() {
  const isNative = useIsNative();

  const share = useCallback(async (data: ShareData): Promise<'shared' | 'copied' | 'unsupported'> => {
    // ── Capacitor native share ─────────────────────────────────────────────
    if (isNative) {
      try {
        const { Share } = await import('@capacitor/share');
        await Share.share({ title: data.title, text: data.text, url: data.url, dialogTitle: data.title });
        return 'shared';
      } catch { /* user dismissed */ return 'copied'; }
    }

    // ── Web Share API ─────────────────────────────────────────────────────
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: data.title, text: data.text, url: data.url });
        return 'shared';
      } catch { return 'copied'; }
    }

    // ── Clipboard fallback ────────────────────────────────────────────────
    try {
      await navigator.clipboard.writeText(data.url ?? data.text);
      return 'copied';
    } catch {
      return 'unsupported';
    }
  }, [isNative]);

  return { share };
}
