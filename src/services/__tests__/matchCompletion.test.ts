import { describe, it, expect, vi } from 'vitest';
import { completeMatch } from '../matchCompletion';
import { MOCK_MATCHES } from '@/data/mockMatches';

// Mock Firestore — we don't want real network calls in tests
vi.mock('firebase/firestore', () => ({
  doc:             vi.fn(() => ({})),
  writeBatch:      vi.fn(() => ({ update: vi.fn(), commit: vi.fn().mockResolvedValue(undefined) })),
  serverTimestamp: vi.fn(() => ({ _type: 'serverTimestamp' })),
  collection:      vi.fn(() => ({})),
  addDoc:          vi.fn().mockResolvedValue({ id: 'feed-post-1' }),
}));

vi.mock('@/services/firebase', () => ({
  db: {},
}));

describe('completeMatch', () => {
  const match = MOCK_MATCHES[0]; // doubles, maya+james vs kira+lena

  it('returns correct winnerId for team 1 win', async () => {
    const result = await completeMatch(match, 11, 7);
    expect(result.winnerId).toBe('1');
  });

  it('returns correct winnerId for team 2 win', async () => {
    const result = await completeMatch(match, 7, 11);
    expect(result.winnerId).toBe('2');
  });

  it('produces rating deltas for all 4 players (doubles)', async () => {
    const result = await completeMatch(match, 11, 7);
    expect(result.ratingDeltas).toHaveLength(4);
  });

  it('winners have positive delta', async () => {
    const result = await completeMatch(match, 11, 7);
    const winnerIds = match.team1.players.map(p => p.id);
    const winnerDeltas = result.ratingDeltas.filter(r => winnerIds.includes(r.playerId));
    winnerDeltas.forEach(d => expect(d.delta).toBeGreaterThan(0));
  });

  it('losers have negative delta', async () => {
    const result = await completeMatch(match, 11, 7);
    const loserIds = match.team2.players.map(p => p.id);
    const loserDeltas = result.ratingDeltas.filter(r => loserIds.includes(r.playerId));
    loserDeltas.forEach(d => expect(d.delta).toBeLessThan(0));
  });

  it('new ratings are within valid range', async () => {
    const result = await completeMatch(match, 11, 7);
    result.ratingDeltas.forEach(rd => {
      expect(rd.newRating).toBeGreaterThanOrEqual(2.0);
      expect(rd.newRating).toBeLessThanOrEqual(8.0);
    });
  });
});

