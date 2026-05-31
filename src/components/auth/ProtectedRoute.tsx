import { type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

interface Props {
  children: ReactNode;
  /** Redirect target when not authenticated. Default: '/login' */
  redirectTo?: string;
}

/**
 * Wrap any route that requires authentication.
 * Shows a spinner while Firebase resolves the initial auth state.
 * Redirects to /login (preserving the attempted URL) if not signed in.
 *
 * Usage in App.tsx:
 *   <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
 */
export function ProtectedRoute({ children, redirectTo = '/login' }: Props) {
  const { user, loading } = useAuthStore();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-bg">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-full border-2 border-navy-dark border-t-transparent animate-spin"/>
          <p className="font-display text-lg text-navy-dark">Pikol Pipol</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={redirectTo} state={{ from: location.pathname }} replace/>;
  }

  return <>{children}</>;
}
