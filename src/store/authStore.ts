/**
 * Auth store — Zustand.
 * Holds the current Firebase user and player profile.
 * Initialised in main.tsx via AuthProvider.
 */
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
// User type from Firebase Auth
type User = import('firebase/auth').User;
import type { Player } from '@/types';

interface AuthState {
  // State
  user:          User | null;
  player:        Player | null;
  loading:       boolean;
  error:         string | null;

  // Actions
  setUser:       (user: User | null) => void;
  setPlayer:     (player: Player | null) => void;
  setLoading:    (loading: boolean) => void;
  setError:      (error: string | null) => void;
  reset:         () => void;
}

const initialState = {
  user:    null,
  player:  null,
  loading: true,    // true until Firebase resolves initial auth state
  error:   null,
};

export const useAuthStore = create<AuthState>()(
  devtools(
    (set) => ({
      ...initialState,

      setUser:    (user)    => set({ user },    false, 'auth/setUser'),
      setPlayer:  (player)  => set({ player },  false, 'auth/setPlayer'),
      setLoading: (loading) => set({ loading }, false, 'auth/setLoading'),
      setError:   (error)   => set({ error },   false, 'auth/setError'),
      reset:      ()        => set(initialState, false, 'auth/reset'),
    }),
    { name: 'AuthStore' },
  ),
);

// Convenience selectors
export const selectUser     = (s: AuthState) => s.user;
export const selectPlayer   = (s: AuthState) => s.player;
export const selectIsAuthed = (s: AuthState) => s.user !== null;
export const selectLoading  = (s: AuthState) => s.loading;

