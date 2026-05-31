/**
 * useShareMatch — generate and share a deep link for a match.
 */
import { useCallback } from 'react';
import { useShare } from './useShare';
import { useToast } from '@/store/uiStore';
import type { Match } from '@/types';

export function useShareMatch() {
  const { share } = useShare();
  const toast     = useToast();

  const shareMatch = useCallback(async (match: Match) => {
    const t1 = match.team1.players.map(p => p.name.split(' ')[0]).join(' & ');
    const t2 = match.team2.players.map(p => p.name.split(' ')[0]).join(' & ');
    const score = match.status === 'completed'
      ? ` · ${match.team1.score}–${match.team2.score}`
      : '';

    const result = await share({
      title: 'Pikol Pipol',
      text:  `${t1} vs ${t2}${score} — watch live on Pikol Pipol`,
      url:   `https://pikolpipol.app/matches/${match.id}`,
    });

    if (result === 'copied') toast.info('Link copied!', 'Share link copied to clipboard');
  }, [share, toast]);

  return { shareMatch };
}
