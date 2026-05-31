import { type ReactNode, Suspense } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import { Skeleton } from '@/components/ui/Skeleton';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  errorFallback?: (error: Error, reset: () => void) => ReactNode;
}

/**
 * Combines Suspense + ErrorBoundary for async data sections.
 * Shows a skeleton while loading, catches errors gracefully.
 *
 * Usage:
 *   <AsyncBoundary>
 *     <LeaderboardSection />   ← uses useSuspenseQuery
 *   </AsyncBoundary>
 */
export function AsyncBoundary({ children, fallback, errorFallback }: Props) {
  return (
    <ErrorBoundary fallback={errorFallback}>
      <Suspense fallback={fallback ?? <Skeleton lines={3}/>}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}
