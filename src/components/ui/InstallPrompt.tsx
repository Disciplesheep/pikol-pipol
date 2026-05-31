import { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { usePlatform } from '@/hooks/usePlatform';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

/**
 * Shows a subtle "Add to Home Screen" banner when the PWA install prompt is available.
 * Dismissed state persists in localStorage.
 */
export function InstallPrompt() {
  const platform = usePlatform();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem('pwa-install-dismissed') === 'true',
  );

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Don't show on native (already installed) or if already dismissed
  if (platform === 'ios' || platform === 'android' || platform === 'pwa' || dismissed || !deferredPrompt) return null;

  async function handleInstall() {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') setDeferredPrompt(null);
  }

  function handleDismiss() {
    localStorage.setItem('pwa-install-dismissed', 'true');
    setDismissed(true);
  }

  return (
    <div className="fixed bottom-20 md:bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 z-40">
      <div className="bg-navy-dark text-white rounded-2xl shadow-xl p-4 flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
          <Download size={20}/>
        </div>
        <div className="flex-1">
          <p className="font-display text-sm font-semibold">Add to Home Screen</p>
          <p className="text-xs text-violet-muted/20 mt-0.5">Install Pikol Pipol for quick access, offline scoring, and native feel.</p>
          <div className="flex gap-2 mt-3">
            <button onClick={handleInstall}
              className="px-3 py-1.5 bg-lime text-white text-xs rounded-lg font-medium hover:bg-blush-dark transition-all">
              Install
            </button>
            <button onClick={handleDismiss}
              className="px-3 py-1.5 bg-white/10 text-white text-xs rounded-lg font-medium hover:bg-white/20 transition-all">
              Not now
            </button>
          </div>
        </div>
        <button onClick={handleDismiss} className="text-navy-muted hover:text-white">
          <X size={16}/>
        </button>
      </div>
    </div>
  );
}
