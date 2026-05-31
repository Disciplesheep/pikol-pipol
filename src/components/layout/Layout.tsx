import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './Navbar';
import { OfflineBanner } from '@/components/ui/OfflineBanner';
import { InstallPrompt } from '@/components/ui/InstallPrompt';
import { useIsNative } from '@/hooks/usePlatform';
import { useAndroidBack } from '@/hooks/useAndroidBack';

export function Layout() {
  const isNative = useIsNative();
  useAndroidBack();

  useEffect(() => {
    if (!isNative) return;
    import('@capacitor/splash-screen').then(({ SplashScreen }) => {
      SplashScreen.hide({ fadeOutDuration: 300 });
    }).catch(() => {});
  }, [isNative]);

  return (
    <div className="min-h-screen bg-surface-bg dark:bg-gray-950 transition-colors">
      <OfflineBanner />
      <Navbar />
      <main className="md:ml-56 pb-20 md:pb-0 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Outlet />
        </div>
      </main>
      <InstallPrompt />
    </div>
  );
}
