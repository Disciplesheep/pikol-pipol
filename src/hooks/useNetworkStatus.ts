import { useEffect, useState } from 'react';
import { useIsNative } from './usePlatform';

export interface NetworkStatus {
  connected: boolean;
  connectionType: 'wifi' | 'cellular' | 'none' | 'unknown';
}

/**
 * Cross-platform network status.
 * On native: uses @capacitor/network for accurate connection type.
 * On web: uses navigator.onLine + online/offline events.
 */
export function useNetworkStatus(): NetworkStatus {
  const isNative = useIsNative();
  const [status, setStatus] = useState<NetworkStatus>({ connected: navigator.onLine, connectionType: 'unknown' });

  useEffect(() => {
    if (isNative) {
      let listenerHandle: { remove: () => void } | null = null;

      import('@capacitor/network').then(({ Network }) => {
        Network.getStatus().then(s => {
          setStatus({ connected: s.connected, connectionType: s.connectionType as NetworkStatus['connectionType'] });
        });
        Network.addListener('networkStatusChange', s => {
          setStatus({ connected: s.connected, connectionType: s.connectionType as NetworkStatus['connectionType'] });
        }).then(h => { listenerHandle = h; });
      });

      return () => { listenerHandle?.remove(); };
    } else {
      const onOnline  = () => setStatus({ connected: true,  connectionType: 'unknown' });
      const onOffline = () => setStatus({ connected: false, connectionType: 'none' });
      window.addEventListener('online',  onOnline);
      window.addEventListener('offline', onOffline);
      return () => { window.removeEventListener('online', onOnline); window.removeEventListener('offline', onOffline); };
    }
  }, [isNative]);

  return status;
}
