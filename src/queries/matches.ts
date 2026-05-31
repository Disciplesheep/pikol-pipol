import {
  useQuery, useMutation, useQueryClient,
  useInfiniteQuery, type InfiniteData,
} from '@tanstack/react-query';
import { MOCK_MATCHES, getUpcomingMatches } from '@/data/mockMatches';
import { useToast } from '@/store/uiStore';
import type { Match } from '@/types';

export const matchKeys = {
  all:      ['matches'] as const,
  upcoming: ['matches', 'upcoming'] as const,
  detail:   (id: string) => ['matches', id] as const,
  player:   (pid: string) => ['matches', 'player', pid] as const,
  feed:     ['matches', 'feed'] as const,
};

const PAGE_SIZE = 10;

export function useUpcomingMatches() {
  return useQuery({
    queryKey: matchKeys.upcoming,
    queryFn:  async (): Promise<Match[]> => getUpcomingMatches(),
    refetchInterval: 30_000,
  });
}

export function useMatch(id: string) {
  return useQuery({
    queryKey: matchKeys.detail(id),
    queryFn:  async (): Promise<Match | null> =>
      MOCK_MATCHES.find(m => m.id === id) ?? null,
    enabled: !!id,
  });
}

/** Paginated match history — infinite scroll ready. */
export function useMatchHistory(playerId: string) {
  return useInfiniteQuery<Match[], Error, InfiniteData<Match[]>, ReturnType<typeof matchKeys.player>, number>({
    queryKey:            matchKeys.player(playerId),
    initialPageParam:    0,
    getNextPageParam:    (lastPage, _, lastPageParam) =>
      lastPage.length === PAGE_SIZE ? lastPageParam + 1 : undefined,
    queryFn: async ({ pageParam }) => {
      // TODO: replace with Firestore paginated query using startAfter(lastDoc)
      const all = MOCK_MATCHES.filter(
        m => m.team1.players.some(p => p.id === playerId) ||
             m.team2.players.some(p => p.id === playerId),
      );
      return all.slice(pageParam * PAGE_SIZE, (pageParam + 1) * PAGE_SIZE);
    },
  });
}

/** Create match with optimistic update. */
export function useCreateMatch() {
  const qc    = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: async (match: Omit<Match, 'id'>): Promise<Match> => {
      // TODO: replace with createMatch(match) from @/services/matches
      return { id: `m-${Date.now()}`, ...match };
    },

    // Optimistic: add the new match immediately
    onMutate: async (newMatch) => {
      await qc.cancelQueries({ queryKey: matchKeys.upcoming });
      const previous = qc.getQueryData<Match[]>(matchKeys.upcoming);

      qc.setQueryData<Match[]>(matchKeys.upcoming, old => [
        ...(old ?? []),
        { id: `m-optimistic-${Date.now()}`, ...newMatch },
      ]);

      return { previous };
    },

    // On failure: roll back
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) {
        qc.setQueryData(matchKeys.upcoming, ctx.previous);
      }
      toast.error('Failed to schedule match', 'Changes reverted');
    },

    // On success: invalidate to get real server data
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: matchKeys.all });
      toast.success('Match scheduled!');
    },
  });
}

/** Cancel match with optimistic update. */
export function useCancelMatch() {
  const qc    = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: async (_matchId: string): Promise<void> => {
      // TODO: updateDoc(doc(db, 'matches', matchId), { status: 'cancelled' })
    },

    onMutate: async (matchId) => {
      await qc.cancelQueries({ queryKey: matchKeys.upcoming });
      const previous = qc.getQueryData<Match[]>(matchKeys.upcoming);

      qc.setQueryData<Match[]>(matchKeys.upcoming, old =>
        (old ?? []).filter(m => m.id !== matchId),
      );

      return { previous };
    },

    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(matchKeys.upcoming, ctx.previous);
      toast.error('Failed to cancel match');
    },

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: matchKeys.all });
      toast.success('Match cancelled');
    },
  });
}

