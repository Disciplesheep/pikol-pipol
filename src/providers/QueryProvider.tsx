import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime:         60 * 1000,          // 1 min — don't refetch too aggressively
      gcTime:            5 * 60 * 1000,       // 5 min cache
      retry:             2,
      refetchOnWindowFocus: false,            // annoying on mobile
    },
    mutations: {
      retry: 1,
    },
  },
});

export { queryClient };

export function QueryProvider({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left"/>}
    </QueryClientProvider>
  );
}
