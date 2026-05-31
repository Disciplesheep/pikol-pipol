/**
 * useRealtimeMatch — subscribes to a live Firestore match document.
 *
 * On mock mode: simulates score ticks every 4s so you can demo
 * the real-time UI without a Firebase project.
 *
 * On production: swap MOCK_MODE = false and provide a real matchId.
 */
import { useEffect, useState, useRef } from 'react';
import type { Match } from '@/types';
import { MOCK_MATCHES } from '@/data/mockMatches';

const MOCK_MODE = false; // flip to false when Firebase is wired

export interface RealtimeMatchState {
  match:       Match | null;
  loading:     boolean;
  error:       string | null;
  connected:   boolean;
}

export function useRealtimeMatch(matchId: string): RealtimeMatchState {
  const [state, setState] = useState<RealtimeMatchState>({
    match:     null,
    loading:   true,
    error:     null,
    connected: false,
  });

  const unsubRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!matchId) return;

    if (MOCK_MODE) {
      // ── Mock: simulate score ticks ─────────────────────────────────────
      const base = MOCK_MATCHES.find(m => m.id === matchId) ?? MOCK_MATCHES[5];
      const sim = { ...base, team1: { ...base.team1 }, team2: { ...base.team2 } };

      setState({ match: sim, loading: false, error: null, connected: true });

      const interval = setInterval(() => {
        setState(prev => {
          if (!prev.match || prev.match.status !== 'live') return prev;
          const updated = { ...prev.match,
            team1: { ...prev.match.team1 },
            team2: { ...prev.match.team2 },
          };
          // Random team scores
          if (Math.random() > 0.5) updated.team1.score += 1;
          else                     updated.team2.score += 1;
          // End at 11
          if (updated.team1.score >= 11 || updated.team2.score >= 11) {
            updated.status   = 'completed';
            updated.winnerId = updated.team1.score >= 11 ? '1' : '2';
            clearInterval(interval);
          }
          return { ...prev, match: updated };
        });
      }, 4000);

      return () => clearInterval(interval);
    }

    // ── Production: Firestore onSnapshot ──────────────────────────────────
    let active = true;

    import('firebase/firestore').then(({ doc, onSnapshot }) =>
      import('@/services/firebase').then(({ db }) => {
        if (!active) return;

        setState(prev => ({ ...prev, loading: true, connected: false }));

        const unsub = onSnapshot(
          doc(db, 'matches', matchId),
          (snap: import('firebase/firestore').DocumentSnapshot) => {
            if (!active) return;
            if (!snap.exists()) {
              setState({ match: null, loading: false, error: 'Match not found', connected: false });
              return;
            }
            setState({
              match:     { id: snap.id, ...snap.data() } as Match,
              loading:   false,
              error:     null,
              connected: true,
            });
          },
          (err: Error) => {
            if (!active) return;
            setState(prev => ({ ...prev, loading: false, error: err.message, connected: false }));
          },
        );

        unsubRef.current = unsub;
      })
    );

    return () => {
      active = false;
      unsubRef.current?.();
    };
  }, [matchId]);

  return state;
}

