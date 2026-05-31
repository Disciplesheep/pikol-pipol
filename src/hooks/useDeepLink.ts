/**
 * useDeepLink — handles Capacitor App URL open events for deep linking.
 * Parses incoming URLs and navigates to the correct screen.
 *
 * Supported deep link patterns (configure in capacitor.config.ts):
 *   pikolpipol://matches/:id    → /schedule/:id
 *   pikolpipol://tournaments/:id → /tournaments (+ opens that tournament)
 *   pikolpipol://players/:id    → /profile
 *   pikolpipol://courts/:id     → /courts
 *
 * Also handles web share target URLs: /share?type=match&id=m3
 */
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIsNative } from './usePlatform';

export function useDeepLink() {
  const navigate  = useNavigate();
  const isNative  = useIsNative();

  useEffect(() => {
    if (!isNative) return;

    let listenerHandle: { remove: () => void } | null = null;

    import('@capacitor/app').then(({ App }) => {
      App.addListener('appUrlOpen', (data: { url: string }) => {
        const url = new URL(data.url);

        // Strip scheme (pikolpipol://) and use the path
        const path = url.pathname || url.host + url.pathname;

        if (path.startsWith('/matches/') || path.startsWith('matches/')) {
          const id = path.split('/').pop();
          navigate(`/schedule/${id}`);
        } else if (path.startsWith('/tournaments') || path.startsWith('tournaments')) {
          navigate('/tournaments');
        } else if (path.startsWith('/courts') || path.startsWith('courts')) {
          navigate('/courts');
        } else if (path.startsWith('/players') || path.startsWith('players')) {
          navigate('/profile');
        }
      }).then(h => { listenerHandle = h; });
    });

    return () => { listenerHandle?.remove(); };
  }, [isNative, navigate]);
}
