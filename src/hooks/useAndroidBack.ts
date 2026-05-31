/**
 * useAndroidBack — handles the Android hardware back button via Capacitor.
 * Call at the top of Layout or App so it always runs.
 *
 * Default behaviour:
 *  - If there's history to go back to → navigate(-1)
 *  - If at root (/) → show "Press back again to exit" toast, then exit on second press
 *
 * Pages can override this by calling App.addListener themselves (the last
 * listener registered wins — use removeAllListeners before adding a new one).
 */
import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useIsNative } from './usePlatform';
import { useToast } from '@/store/uiStore';

export function useAndroidBack() {
  const isNative      = useIsNative();
  const navigate      = useNavigate();
  const location      = useLocation();
  const toast         = useToast();
  const pressedOnce   = useRef(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isNative) return;

    let handle: { remove: () => void } | null = null;

    import('@capacitor/app').then(({ App }) => {
      App.addListener('backButton', ({ canGoBack }) => {
        if (canGoBack && location.pathname !== '/') {
          navigate(-1);
          return;
        }

        // At root — double-press to exit
        if (pressedOnce.current) {
          App.exitApp();
          return;
        }

        pressedOnce.current = true;
        toast.info('Press back again to exit');

        toastTimerRef.current = setTimeout(() => {
          pressedOnce.current = false;
        }, 2000);
      }).then(h => { handle = h; });
    });

    return () => {
      handle?.remove();
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, [isNative, navigate, location.pathname, toast]);
}
