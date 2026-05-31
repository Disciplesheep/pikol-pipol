/**
 * useMatchCompletion — called from Scoreboard when gameOver = true.
 * Handles rating display, Firestore write, and toast notifications.
 */
import { useState, useCallback } from 'react';
import { useToast } from '@/store/uiStore';
import { useHaptics } from './useHaptics';
import { completeMatch, type MatchCompletionResult } from '@/services/matchCompletion';
import type { Match } from '@/types';

export interface CompletionState {
  submitting: boolean;
  result:     MatchCompletionResult | null;
  error:      string | null;
}

export function useMatchCompletion() {
  const toast    = useToast();
  const { notification } = useHaptics();

  const [state, setState] = useState<CompletionState>({
    submitting: false,
    result:     null,
    error:      null,
  });

  const submit = useCallback(async (
    match: Match,
    score1: number,
    score2: number,
  ) => {
    setState({ submitting: true, result: null, error: null });

    // Haptic feedback — "match complete" feel on native
    await notification('success');

    try {
      const result = await completeMatch(match, score1, score2);
      setState({ submitting: false, result, error: null });

      const winnerName = score1 > score2
        ? match.team1.players[0].name.split(' ')[0]
        : match.team2.players[0].name.split(' ')[0];

      toast.success(`${winnerName} wins!`, 'Ratings updated');
      return result;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save match';
      setState({ submitting: false, result: null, error: msg });
      toast.error('Could not save match', msg);
      throw err;
    }
  }, [toast, notification]);

  const reset = useCallback(() => {
    setState({ submitting: false, result: null, error: null });
  }, []);

  return { ...state, submit, reset };
}
