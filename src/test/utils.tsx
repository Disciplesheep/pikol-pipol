import { type ReactNode } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { screen, fireEvent, waitFor } from '@testing-library/dom';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0 },
      mutations: { retry: false },
    },
  });
}

interface WrapperProps { children: ReactNode; initialEntries?: string[]; }

function AllProviders({ children, initialEntries = ['/'] }: WrapperProps) {
  const qc = createTestQueryClient();
  return (
    <MemoryRouter initialEntries={initialEntries}>
      <QueryClientProvider client={qc}>
        {children}
      </QueryClientProvider>
    </MemoryRouter>
  );
}

function customRender(ui: React.ReactElement, options?: RenderOptions & { initialEntries?: string[] }) {
  const { initialEntries, ...rest } = options ?? {};
  return render(ui, {
    wrapper: ({ children }) => <AllProviders initialEntries={initialEntries}>{children}</AllProviders>,
    ...rest,
  });
}

export * from '@testing-library/react';
export { customRender as render, screen, fireEvent, waitFor };
