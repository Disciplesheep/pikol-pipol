/**
 * Live match store — Zustand.
 * Manages the active live-scoring session.
 * Syncs to Firestore when a matchId is set.
 */
import { create } from 'zustand';
import { devtools, subscribeWithSelector } from 'zustand/middleware';
import type { LiveScoreState, TeamIndex } from '@/types';

interface MatchStore {
  // Current live score state (null = no active match)
  liveScore: LiveScoreState | null;

  // Actions
  setLiveScore:  (state: LiveScoreState | null) => void;
  updateScores:  (scores: [number, number], serving: TeamIndex) => void;
  endMatch:      (winnerId: TeamIndex) => void;
}

export const useMatchStore = create<MatchStore>()(
  devtools(
    subscribeWithSelector((set) => ({
      liveScore: null,

      setLiveScore: (liveScore) =>
        set({ liveScore }, false, 'match/setLiveScore'),

      updateScores: (scores, serving) =>
        set(
          (s) => s.liveScore ? { liveScore: { ...s.liveScore, scores, serving } } : s,
          false,
          'match/updateScores',
        ),

      endMatch: (winnerId) =>
        set(
          (s) => s.liveScore ? { liveScore: { ...s.liveScore, gameOver: true, winnerId } } : s,
          false,
          'match/endMatch',
        ),
    })),
    { name: 'MatchStore' },
  ),
);
