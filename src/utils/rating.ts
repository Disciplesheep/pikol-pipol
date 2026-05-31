const RATING_MIN = 2.0;
const RATING_MAX = 8.0;
const RATING_START = 3.5;

function kFactor(totalMatches: number): number {
  if (totalMatches < 10) return 0.5;
  if (totalMatches < 30) return 0.3;
  return 0.2;
}
export function expectedScore(ratingA: number, ratingB: number): number {
  return 1 / (1 + Math.pow(10, (ratingB - ratingA) / 1.5));
}
export interface RatingResult { newRating: number; delta: number; }
export function calculateNewRating(playerRating: number, opponentRating: number, won: boolean, totalMatches: number): RatingResult {
  const k = kFactor(totalMatches);
  const expected = expectedScore(playerRating, opponentRating);
  const actual = won ? 1 : 0;
  const delta = parseFloat((k * (actual - expected)).toFixed(3));
  const newRating = Math.min(RATING_MAX, Math.max(RATING_MIN, parseFloat((playerRating + delta).toFixed(3))));
  return { newRating, delta };
}
export function ratingToSkillLevel(rating: number): string {
  if (rating < 3.0) return 'Beginner';
  if (rating < 4.0) return 'Intermediate';
  if (rating < 5.0) return 'Advanced';
  if (rating < 6.5) return 'Expert';
  return 'Pro';
}
export function formatRating(rating: number): string { return rating.toFixed(1); }
export function ratingProgress(rating: number): number {
  return Math.round(((rating - RATING_MIN) / (RATING_MAX - RATING_MIN)) * 100);
}
export { RATING_START, RATING_MIN, RATING_MAX };
