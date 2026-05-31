import { describe, it, expect } from 'vitest';
import { internalToDUPRApprox, searchDUPRByName, getDUPRProfile } from '../dupr';

describe('internalToDUPRApprox', () => {
  it('maps minimum rating correctly', () => {
    expect(internalToDUPRApprox(2.0)).toBeCloseTo(2.0, 1);
  });

  it('maps maximum rating correctly', () => {
    expect(internalToDUPRApprox(8.0)).toBeLessThanOrEqual(8.0);
  });

  it('stays within 2.0–8.0 range', () => {
    [2.0, 3.5, 4.8, 5.5, 7.0, 8.0].forEach(r => {
      const result = internalToDUPRApprox(r);
      expect(result).toBeGreaterThanOrEqual(2.0);
      expect(result).toBeLessThanOrEqual(8.0);
    });
  });

  it('preserves ordering (higher input → higher output)', () => {
    const r1 = internalToDUPRApprox(3.5);
    const r2 = internalToDUPRApprox(5.0);
    const r3 = internalToDUPRApprox(7.0);
    expect(r1).toBeLessThan(r2);
    expect(r2).toBeLessThan(r3);
  });
});

describe('searchDUPRByName (mock mode)', () => {
  it('returns empty array for short queries', async () => {
    const results = await searchDUPRByName('ab');
    expect(results).toHaveLength(0);
  });

  it('returns mock result for valid query', async () => {
    const results = await searchDUPRByName('Maya Reyes');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].displayName).toBe('Maya Reyes');
  });
});

describe('getDUPRProfile (mock mode)', () => {
  it('returns a mock profile', async () => {
    const profile = await getDUPRProfile('dupr_123');
    expect(profile).not.toBeNull();
    expect(profile?.duprId).toBe('dupr_123');
  });
});
