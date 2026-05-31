import { RefreshCw } from 'lucide-react';
import { usePWAUpdate } from '@/hooks/usePWAUpdate';

/**
 * Shows a non-intrusive banner when a new app version is ready.
 * Add <PWAUpdatePrompt /> inside Layout next to ToastContainer.
 */
export function PWAUpdatePrompt() {
  const { needRefresh, update } = usePWAUpdate();
  if (!needRefresh) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed bottom-24 md:bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 z-40"
    >
      <div className="bg-navy-dark text-white rounded-2xl shadow-xl p-4 flex items-start gap-3">
        <RefreshCw size={18} className="flex-shrink-0 mt-0.5 text-lime"/>
        <div className="flex-1">
          <p className="font-display text-sm font-semibold">Update available</p>
          <p className="text-xs text-violet-muted/20 mt-0.5">A new version of Pikol Pipol is ready.</p>
        </div>
        <button
          onClick={update}
          className="flex-shrink-0 px-3 py-1.5 bg-lime text-white text-xs rounded-lg font-medium hover:bg-blush-dark transition-all"
        >
          Refresh
        </button>
      </div>
    </div>
  );
}
