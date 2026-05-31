import { useEffect, useState } from 'react';

export type Platform = 'web' | 'ios' | 'android' | 'pwa';

/**
 * Detect the current runtime platform.
 * - 'ios' / 'android'  →  inside Capacitor native wrapper
 * - 'pwa'              →  installed as a Progressive Web App
 * - 'web'              →  regular browser tab
 */
export function usePlatform(): Platform {
  const [platform, setPlatform] = useState<Platform>('web');

  useEffect(() => {
    const isCapacitor = typeof (window as Window & { Capacitor?: { isNativePlatform: () => boolean; getPlatform: () => string } }).Capacitor !== 'undefined'
      && (window as Window & { Capacitor?: { isNativePlatform: () => boolean } }).Capacitor?.isNativePlatform?.();

    if (isCapacitor) {
      const cap = (window as Window & { Capacitor?: { getPlatform: () => string } }).Capacitor;
      const p = cap?.getPlatform?.() ?? 'web';
      setPlatform(p === 'ios' ? 'ios' : p === 'android' ? 'android' : 'web');
      return;
    }

    const isPWA =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;

    setPlatform(isPWA ? 'pwa' : 'web');
  }, []);

  return platform;
}

export function useIsNative(): boolean {
  const p = usePlatform();
  return p === 'ios' || p === 'android';
}
