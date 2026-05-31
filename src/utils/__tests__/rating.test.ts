import { describe, it, expect } from 'vitest';
import {
  calculateNewRating,
  expectedScore,
  ratingToSkillLevel,
  formatRating,
  ratingProgress,
  RATING_MIN,
  RATING_MAX,
  RATING_START,
} from '../rating';

describe('expectedScore', () => {
  it('returns 0.5 when ratings are equal', () => {
    expect(expectedScore(4.0, 4.0)).toBeCloseTo(0.5);
  });

  it('returns > 0.5 when player A has higher rating', () => {
    expect(expectedScore(5.0, 4.0)).toBeGreaterThan(0.5);
  });

  it('returns < 0.5 when player A has lower rating', () => {
    expect(expectedScore(3.0, 5.0)).toBeLessThan(0.5);
  });
});

describe('calculateNewRating', () => {
  it('increases rating on win', () => {
    const { newRating, delta } = calculateNewRating(4.0, 4.0, true, 15);
    expect(newRating).toBeGreaterThan(4.0);
    expect(delta).toBeGreaterThan(0);
  });

  it('decreases rating on loss', () => {
    const { newRating, delta } = calculateNewRating(4.0, 4.0, false, 15);
    expect(newRating).toBeLessThan(4.0);
    expect(delta).toBeLessThan(0);
  });

  it('bigger gain beating a higher-rated player', () => {
    const vsHigher = calculateNewRating(4.0, 6.0, true, 20);
    const vsLower  = calculateNewRating(4.0, 2.5, true, 20);
    expect(vsHigher.delta).toBeGreaterThan(vsLower.delta);
  });

  it('smaller loss to a higher-rated player', () => {
    const vsHigher = calculateNewRating(4.0, 6.0, false, 20);
    const vsLower  = calculateNewRating(4.0, 2.5, false, 20);
    expect(Math.abs(vsHigher.delta)).toBeLessThan(Math.abs(vsLower.delta));
  });

  it('never goes below RATING_MIN', () => {
    const { newRating } = calculateNewRating(RATING_MIN, 8.0, false, 5);
    expect(newRating).toBeGreaterThanOrEqual(RATING_MIN);
  });

  it('never exceeds RATING_MAX', () => {
    const { newRating } = calculateNewRating(RATING_MAX, 2.0, true, 5);
    expect(newRating).toBeLessThanOrEqual(RATING_MAX);
  });

  it('uses higher K-factor for new players', () => {
    const newPlayer = calculateNewRating(3.5, 3.5, true, 5);
    const veteran   = calculateNewRating(3.5, 3.5, true, 50);
    expect(newPlayer.delta).toBeGreaterThan(veteran.delta);
  });
});

describe('ratingToSkillLevel', () => {
  it.each([
    [2.5, 'Beginner'],
    [3.5, 'Intermediate'],
    [4.5, 'Advanced'],
    [5.5, 'Expert'],
    [7.0, 'Pro'],
  ])('maps %.1f → %s', (rating, level) => {
    expect(ratingToSkillLevel(rating)).toBe(level);
  });
});

describe('formatRating', () => {
  it('formats to one decimal place', () => {
    expect(formatRating(5.2)).toBe('5.2');
    expect(formatRating(RATING_START)).toBe('3.5');
  });
});

describe('ratingProgress', () => {
  it('returns 0 at RATING_MIN', () => {
    expect(ratingProgress(RATING_MIN)).toBe(0);
  });
  it('returns 100 at RATING_MAX', () => {
    expect(ratingProgress(RATING_MAX)).toBe(100);
  });
  it('returns ~50 at midpoint', () => {
    const mid = (RATING_MIN + RATING_MAX) / 2;
    expect(ratingProgress(mid)).toBeCloseTo(50, 0);
  });
});
