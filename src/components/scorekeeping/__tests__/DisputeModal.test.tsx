import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@/test/utils';
import { DisputeModal } from '../DisputeModal';
import { MOCK_MATCHES } from '@/data/mockMatches';

const completedMatch = MOCK_MATCHES.find(m => m.status === 'completed')!;

describe('DisputeModal', () => {
  it('renders title and match summary', () => {
    render(<DisputeModal match={completedMatch} onClose={vi.fn()}/>);
    expect(screen.getByText('Dispute Score')).toBeInTheDocument();
    expect(screen.getByText(/Recorded:/)).toBeInTheDocument();
  });

  it('submit is disabled until reason selected', () => {
    render(<DisputeModal match={completedMatch} onClose={vi.fn()}/>);
    expect(screen.getByRole('button', { name: /submit dispute/i })).toBeDisabled();
  });

  it('submit enables after selecting a reason', () => {
    render(<DisputeModal match={completedMatch} onClose={vi.fn()}/>);
    fireEvent.click(screen.getByLabelText('Score recorded incorrectly'));
    expect(screen.getByRole('button', { name: /submit dispute/i })).not.toBeDisabled();
  });

  it('calls onClose when Cancel clicked', () => {
    const onClose = vi.fn();
    render(<DisputeModal match={completedMatch} onClose={onClose}/>);
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('shows success state after submission', async () => {
    render(<DisputeModal match={completedMatch} onClose={vi.fn()}/>);
    fireEvent.click(screen.getByLabelText('Score recorded incorrectly'));
    fireEvent.click(screen.getByRole('button', { name: /submit dispute/i }));
    await waitFor(() => {
      expect(screen.getByText('Dispute submitted')).toBeInTheDocument();
    }, { timeout: 2000 });
  });
});
