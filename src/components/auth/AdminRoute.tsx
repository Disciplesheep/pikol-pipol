import { type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

/**
 * AdminRoute — redirects non-admins to home.
 * Admin role is stored as player.role === 'admin' in Firestore.
 * In mock mode: always shows the panel (no real role check).
 */
export function AdminRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuthStore();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace/>;

  // TODO: check player.role === 'admin' from Firestore
  // const isAdmin = player?.role === 'admin';
  // if (!isAdmin) return <Navigate to="/" replace/>;

  return <>{children}</>;
}
