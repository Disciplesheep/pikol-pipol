import { useRegisterSW } from 'virtual:pwa-register/react';

export function usePWAUpdate() {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r: ServiceWorkerRegistration | undefined) {
      if (r) setInterval(() => r.update(), 60 * 60 * 1000);
    },
    onRegisterError(error: unknown) {
      console.error('[PWA] SW registration error', error);
    },
  });

  return { needRefresh, update: () => updateServiceWorker(true) };
}
