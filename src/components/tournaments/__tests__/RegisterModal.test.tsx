import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@/test/utils';
import { RegisterModal } from '../RegisterModal';
import { MOCK_TOURNAMENTS } from '@/data/mockTournaments';

vi.mock('@/hooks/useHaptics', () => ({
  useHaptics: () => ({ notification: vi.fn() }),
}));
vi.mock('@/services/analytics', () => ({
  analytics: { tournamentRegistered: vi.fn() },
}));

const singlesTournament = MOCK_TOURNAMENTS[1]; // QC Club Championship — singles

describe('RegisterModal', () => {
  it('renders tournament name', () => {
    render(<RegisterModal tournament={singlesTournament} onClose={vi.fn()}/>);
    expect(screen.getByText('QC Club Championship')).toBeInTheDocument();
  });

  it('shows spots left', () => {
    render(<RegisterModal tournament={singlesTournament} onClose={vi.fn()}/>);
    expect(screen.getByText(/spots left/i)).toBeInTheDocument();
  });

  it('Pay button disabled until agreement checked (singles)', () => {
    render(<RegisterModal tournament={singlesTournament} onClose={vi.fn()}/>);
    const payBtn = screen.getByRole('button', { name: /pay/i });
    expect(payBtn).toBeDisabled();
    fireEvent.click(screen.getByRole('checkbox'));
    expect(payBtn).not.toBeDisabled();
  });

  it('calls onClose when Cancel clicked', () => {
    const onClose = vi.fn();
    render(<RegisterModal tournament={singlesTournament} onClose={onClose}/>);
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
