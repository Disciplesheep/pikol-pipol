import { type ReactNode } from 'react';
import { ErrorBoundary } from './ErrorBoundary';

/**
 * Thin wrapper that adds page-level error isolation.
 * Use this around individual page components in App.tsx if you want
 * finer-grained recovery without crashing the whole Layout.
 *
 * The Layout's Navbar stays alive even when the page throws.
 */
export function RouteErrorBoundary({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary
      onError={(err) => {
        // Hook into your error reporting here
        if (import.meta.env.PROD) {
          console.error('[RouteError]', err);
        }
      }}
    >
      {children}
    </ErrorBoundary>
  );
}
