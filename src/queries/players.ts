import { useQuery } from '@tanstack/react-query';
import { MOCK_PLAYERS, CURRENT_USER } from '@/data/mockPlayers';
import type { Player } from '@/types';

export const playerKeys = {
  all:         ['players'] as const,
  leaderboard: ['players', 'leaderboard'] as const,
  detail:      (id: string) => ['players', id] as const,
};

export function useCurrentPlayer() {
  return useQuery({
    queryKey: playerKeys.detail(CURRENT_USER.id),
    queryFn:  (): Player => CURRENT_USER,
    staleTime: Infinity,
  });
}

export function useLeaderboard(n = 20) {
  return useQuery({
    queryKey: playerKeys.leaderboard,
    queryFn:  (): Player[] =>
      [...MOCK_PLAYERS].sort((a, b) => b.rating - a.rating).slice(0, n),
  });
}

export function usePlayer(id: string) {
  return useQuery({
    queryKey: playerKeys.detail(id),
    queryFn:  (): Player | null =>
      MOCK_PLAYERS.find(p => p.id === id) ?? null,
    enabled: !!id,
  });
}

export function usePlayerSearch(query: string) {
  return useQuery({
    queryKey: ['players', 'search', query],
    queryFn:  (): Player[] => {
      if (!query.trim()) return [];
      const q = query.toLowerCase();
      return MOCK_PLAYERS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q),
      );
    },
    enabled:   !!query.trim(),
    staleTime: 30_000,
  });
}
