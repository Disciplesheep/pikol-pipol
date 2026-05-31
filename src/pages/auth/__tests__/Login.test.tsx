import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@/test/utils';
import Login from '../Login';

// Mock the entire auth service
vi.mock('@/services/auth', () => ({
  loginWithEmail:  vi.fn(),
  loginWithGoogle: vi.fn(),
}));

// Mock authStore — return a stable object matching useAuthStore(selector) usage
vi.mock('@/store/authStore', () => ({
  useAuthStore: (selector: (s: { setLoading: (v: boolean) => void }) => unknown) =>
    selector({ setLoading: vi.fn() }),
}));

// Mock useToast
vi.mock('@/store/uiStore', () => ({
  useUIStore: vi.fn(() => ({ addToast: vi.fn(), toasts: [] })),
  useToast: () => ({
    success: vi.fn(),
    error:   vi.fn(),
    info:    vi.fn(),
    warning: vi.fn(),
  }),
}));

import * as authService from '@/services/auth';

describe('Login page', () => {
  beforeEach(() => vi.clearAllMocks());

  it('renders heading', () => {
    render(<Login />, { initialEntries: ['/login'] });
    expect(screen.getByText('Pikol Pipol')).toBeInTheDocument();
  });

  it('renders email and password inputs', () => {
    render(<Login />, { initialEntries: ['/login'] });
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();
  });

  it('renders Sign In button', () => {
    render(<Login />, { initialEntries: ['/login'] });
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('calls loginWithEmail on valid form submit', async () => {
    vi.mocked(authService.loginWithEmail).mockResolvedValue({} as never);
    render(<Login />, { initialEntries: ['/login'] });

    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'test@test.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('••••••••'), {
      target: { value: 'Password1' },
    });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(authService.loginWithEmail).toHaveBeenCalledWith('test@test.com', 'Password1');
    });
  });

  it('has link to register page', () => {
    render(<Login />, { initialEntries: ['/login'] });
    expect(screen.getByText('Create one free')).toBeInTheDocument();
  });

  it('has link to forgot password', () => {
    render(<Login />, { initialEntries: ['/login'] });
    expect(screen.getByText('Forgot?')).toBeInTheDocument();
  });

  it('shows Google sign-in button', () => {
    render(<Login />, { initialEntries: ['/login'] });
    expect(screen.getByText('Continue with Google')).toBeInTheDocument();
  });
});
