import { useState, useCallback } from 'react';
import type { LiveScoreState, TeamIndex, PointEvent } from '../types';

interface Options { matchId: string; winTo?: number; winByTwo?: boolean; }

export function useScorekeeping({ matchId, winTo = 11, winByTwo = true }: Options) {
  const initial: LiveScoreState = {
    matchId, scores: [0, 0], serving: 0, serverNumber: 2,
    pointHistory: [], gameOver: false, winTo,
  };
  const [state, setState] = useState<LiveScoreState>(initial);

  const checkWinner = useCallback((scores: [number, number]): TeamIndex | undefined => {
    const [s1, s2] = scores;
    const lead = winByTwo ? 2 : 1;
    if (s1 >= winTo && s1 - s2 >= lead) return 0;
    if (s2 >= winTo && s2 - s1 >= lead) return 1;
    return undefined;
  }, [winTo, winByTwo]);

  const awardPoint = useCallback((team: TeamIndex) => {
    setState(prev => {
      if (prev.gameOver) return prev;
      const newScores: [number, number] = [prev.scores[0], prev.scores[1]];
      newScores[team] += 1;
      const event: PointEvent = { team, timestamp: Date.now(), scores: [...newScores] as [number, number] };
      const nextServing = team !== prev.serving ? team : prev.serving;
      const nextServerNumber = team !== prev.serving ? 1 : prev.serverNumber;
      const winner = checkWinner(newScores);
      return { ...prev, scores: newScores, serving: nextServing, serverNumber: nextServerNumber,
               pointHistory: [...prev.pointHistory, event], gameOver: winner !== undefined, winnerId: winner };
    });
  }, [checkWinner]);

  const undoPoint = useCallback(() => {
    setState(prev => {
      if (!prev.pointHistory.length) return prev;
      const history = prev.pointHistory.slice(0, -1);
      const lastScores = history.length ? history[history.length - 1].scores : [0, 0] as [number, number];
      return { ...prev, scores: lastScores, pointHistory: history, gameOver: false, winnerId: undefined };
    });
  }, []);

  const resetMatch = useCallback(() => setState({ ...initial }), []); // eslint-disable-line

  const announceScore = useCallback((): string => {
    const { scores, serving, serverNumber } = state;
    return scores[serving] + ' - ' + scores[serving === 0 ? 1 : 0] + ' - ' + serverNumber;
  }, [state]);

  return { state, awardPoint, undoPoint, resetMatch, announceScore };
}
