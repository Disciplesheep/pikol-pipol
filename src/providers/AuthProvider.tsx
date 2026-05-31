import { type ReactNode, useEffect } from 'react';
import { onAuthChange, getPlayerProfile } from '@/services/auth';
import { useAuthStore } from '@/store/authStore';

/**
 * Subscribes to Firebase auth state and syncs to Zustand.
 * Wrap <App /> with this at the top of main.tsx.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const { setUser, setPlayer, setLoading } = useAuthStore();

  useEffect(() => {
    const unsub = onAuthChange(async (user) => {
      setUser(user);
      if (user) {
        const player = await getPlayerProfile(user.uid);
        setPlayer(player);
      } else {
        setPlayer(null);
      }
      setLoading(false);
    });
    return unsub;
  }, [setUser, setPlayer, setLoading]);

  return <>{children}</>;
}
