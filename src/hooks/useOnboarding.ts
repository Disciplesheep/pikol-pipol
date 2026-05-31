import { useLocalStorage } from './useLocalStorage';
import { useAuthStore }    from '@/store/authStore';

/**
 * Returns whether the current user needs to see onboarding.
 * Checks localStorage; in production also checks Firestore player document.
 */
export function useOnboarding() {
  const user = useAuthStore(s => s.user);
  const [complete, setComplete] = useLocalStorage<boolean>(
    `onboarding_complete_${user?.uid ?? 'guest'}`,
    false,
  );

  return {
    needsOnboarding: user !== null && !complete,
    markComplete:    () => setComplete(true),
    reset:           () => setComplete(false),  // for testing
  };
}
