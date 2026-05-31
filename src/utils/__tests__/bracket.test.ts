import { describe, it, expect } from 'vitest';
import { generateSingleElimBracket, getRoundMatches, totalRounds, roundName } from '../bracket';
import { MOCK_PLAYERS } from '@/data/mockPlayers';
import type { TournamentEntry } from '@/types';

function makeEntries(n: number): TournamentEntry[] {
  return MOCK_PLAYERS.slice(0, n).map((p, i) => ({ id: 'e' + i, players: [p], seed: i + 1 }));
}

describe('totalRounds', () => {
  it.each([[4, 2], [8, 3], [16, 4]])('%i entries → %i rounds', (n, r) => {
    expect(totalRounds(n)).toBe(r);
  });
});

describe('roundName', () => {
  it('names the last round "Final"', () => {
    expect(roundName(3, 3)).toBe('Final');
  });
  it('names the second-to-last round "Semifinal"', () => {
    expect(roundName(2, 3)).toBe('Semifinal');
  });
  it('names the third-to-last round "Quarterfinal"', () => {
    expect(roundName(1, 3)).toBe('Quarterfinal');
  });
});

describe('generateSingleElimBracket', () => {
  it('creates correct number of matches for 4 entries', () => {
    const entries = makeEntries(4);
    const bracket = generateSingleElimBracket(entries);
    // 4 entries → 2 semis + 1 final = 3 matches
    expect(bracket).toHaveLength(3);
  });

  it('creates correct number of matches for 8 entries', () => {
    const entries = makeEntries(8);
    const bracket = generateSingleElimBracket(entries);
    // 8 entries → 4 + 2 + 1 = 7 matches
    expect(bracket).toHaveLength(7);
  });

  it('all round-1 matches are scheduled', () => {
    const entries = makeEntries(4);
    const bracket = generateSingleElimBracket(entries);
    getRoundMatches(bracket, 1).forEach(m => {
      expect(m.status).toBe('scheduled');
    });
  });

  it('seeds top vs bottom in round 1 (1 vs 4 for 4-entry bracket)', () => {
    const entries = makeEntries(4);
    const bracket = generateSingleElimBracket(entries);
    const r1 = getRoundMatches(bracket, 1);
    const seeds = r1.map(m => [m.entry1?.seed, m.entry2?.seed]).sort();
    // 1 vs 4 and 2 vs 3
    expect(seeds).toContainEqual([1, 4]);
    expect(seeds).toContainEqual([2, 3]);
  });
});
