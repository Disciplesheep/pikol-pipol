import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';

export function OfflineBanner() {
  const { connected } = useNetworkStatus();
  if (connected) return null;
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-blush-dark text-white text-center py-2 text-sm font-body flex items-center justify-center gap-2">
      <WifiOff size={15}/>
      You're offline — showing cached data
    </div>
  );
}
