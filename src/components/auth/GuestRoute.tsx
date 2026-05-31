import { type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

/**
 * Prevents authenticated users from visiting Login/Register.
 * Redirects to home if already signed in.
 */
export function GuestRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuthStore();
  if (loading) return null;
  if (user)    return <Navigate to="/" replace/>;
  return <>{children}</>;
}
