import { useCallback } from 'react';
import { useIsNative } from './usePlatform';

type ImpactStyle = 'light' | 'medium' | 'heavy';

/**
 * Provide haptic feedback on native (Capacitor) or a no-op on web.
 * Usage: const { impact, notification } = useHaptics();
 *        impact('light') on button tap
 *        notification('success') on match point
 */
export function useHaptics() {
  const isNative = useIsNative();

  const impact = useCallback(
    async (style: ImpactStyle = 'medium') => {
      if (!isNative) return;
      try {
        const { Haptics, ImpactStyle: IS } = await import('@capacitor/haptics');
        const styleMap = { light: IS.Light, medium: IS.Medium, heavy: IS.Heavy };
        await Haptics.impact({ style: styleMap[style] });
      } catch { /* graceful no-op if plugin not installed */ }
    },
    [isNative],
  );

  const notification = useCallback(
    async (type: 'success' | 'warning' | 'error' = 'success') => {
      if (!isNative) return;
      try {
        const { Haptics, NotificationType } = await import('@capacitor/haptics');
        const typeMap = {
          success: NotificationType.Success,
          warning: NotificationType.Warning,
          error:   NotificationType.Error,
        };
        await Haptics.notification({ type: typeMap[type] });
      } catch { /* graceful no-op */ }
    },
    [isNative],
  );

  const selectionStart  = useCallback(async () => { if (!isNative) return; try { const { Haptics } = await import('@capacitor/haptics'); await Haptics.selectionStart(); } catch {} }, [isNative]);
  const selectionEnd    = useCallback(async () => { if (!isNative) return; try { const { Haptics } = await import('@capacitor/haptics'); await Haptics.selectionEnd(); } catch {} }, [isNative]);

  return { impact, notification, selectionStart, selectionEnd };
}
