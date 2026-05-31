import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@/test/utils';
import Onboarding from '../Onboarding';

const mockSetOnboarded = vi.fn();

vi.mock('@/hooks/useHaptics', () => ({
  useHaptics: () => ({ impact: vi.fn(), notification: vi.fn() }),
}));

vi.mock('@/hooks/useLocalStorage', () => ({
  useLocalStorage: () => [false, mockSetOnboarded],
}));

vi.mock('@/services/analytics', () => ({
  analytics: { onboardingCompleted: vi.fn() },
}));

describe('Onboarding', () => {
  it('renders welcome step first', () => {
    render(<Onboarding />);
    expect(screen.getByText('Welcome to Pikol Pipol')).toBeInTheDocument();
  });

  it('shows feature list on welcome step', () => {
    render(<Onboarding />);
    expect(screen.getByText(/track live scores/i)).toBeInTheDocument();
  });

  it('advances to skill step on Continue', () => {
    render(<Onboarding />);
    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByText(/what's your level/i)).toBeInTheDocument();
  });

  it('shows all 4 skill options', () => {
    render(<Onboarding />);
    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByText('Beginner')).toBeInTheDocument();
    expect(screen.getByText('Intermediate')).toBeInTheDocument();
    expect(screen.getByText('Advanced')).toBeInTheDocument();
    expect(screen.getByText('Pro')).toBeInTheDocument();
  });

  it('Continue is disabled until skill selected', () => {
    render(<Onboarding />);
    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    const cont = screen.getByRole('button', { name: /continue/i });
    expect(cont).toBeDisabled();
    fireEvent.click(screen.getByText('Intermediate'));
    expect(cont).not.toBeDisabled();
  });

  it('Back button returns to previous step', () => {
    render(<Onboarding />);
    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    fireEvent.click(screen.getByRole('button', { name: /back/i }));
    expect(screen.getByText('Welcome to Pikol Pipol')).toBeInTheDocument();
  });

  it('shows step dots', () => {
    render(<Onboarding />);
    // 4 step dots rendered as divs
    const dots = document.querySelectorAll('.rounded-full.transition-all');
    expect(dots.length).toBeGreaterThanOrEqual(4);
  });
});
