import type { BracketMatch, TournamentEntry } from '../types';

export function generateSingleElimBracket(entries: TournamentEntry[]): BracketMatch[] {
  const n = entries.length;
  const rounds = Math.log2(n);
  const matches: BracketMatch[] = [];
  const sorted = [...entries].sort((a, b) => a.seed - b.seed);
  let lo = 0, hi = sorted.length - 1;
  let pos = 1;
  while (lo < hi) {
    matches.push({ id: 'r1-m' + pos, round: 1, position: pos++, entry1: sorted[lo++], entry2: sorted[hi--], status: 'scheduled' });
  }
  for (let round = 2; round <= rounds; round++) {
    const count = n / Math.pow(2, round);
    for (let p = 1; p <= count; p++) {
      matches.push({ id: 'r' + round + '-m' + p, round, position: p, status: 'scheduled' });
    }
  }
  return matches;
}
export function getRoundMatches(bracket: BracketMatch[], round: number): BracketMatch[] {
  return bracket.filter(m => m.round === round).sort((a, b) => a.position - b.position);
}
export function totalRounds(entryCount: number): number { return Math.ceil(Math.log2(entryCount)); }
export function roundName(round: number, total: number): string {
  const fromEnd = total - round;
  if (fromEnd === 0) return 'Final';
  if (fromEnd === 1) return 'Semifinal';
  if (fromEnd === 2) return 'Quarterfinal';
  return 'Round ' + round;
}
