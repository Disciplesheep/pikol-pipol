/**
 * DUPR (Dynamic Universal Pickleball Rating) API Bridge
 *
 * DUPR is the standard external rating system for competitive pickleball.
 * Our internal rating (2.0–8.0 Elo) is tracked per match.
 * This service syncs/maps between the two.
 *
 * API docs: https://api.dupr.gg (requires partnership agreement)
 * Add to .env.local: VITE_DUPR_API_KEY=your_key_here
 *
 * Current status: STUB — all functions return mock data.
 * To activate: replace mock returns with real fetch() calls.
 */

const DUPR_BASE = 'https://api.dupr.gg/v2';

export interface DUPRProfile {
  duprId:       string;
  displayName:  string;
  singlesRating: number | null;
  doublesRating: number | null;
  verified:      boolean;
  memberSince:   string;
}

export interface DUPRMatch {
  matchId:     string;
  date:        string;
  format:      'singles' | 'doubles';
  winner:      { playerId: string; score: number };
  loser:       { playerId: string; score: number };
  ratingDelta: number;
}

export interface DUPRSyncResult {
  synced:      boolean;
  duprRating:  number | null;
  lastSyncAt:  string;
  error?:      string;
}

/** Search DUPR by name to link an account. */
export async function searchDUPRByName(name: string): Promise<DUPRProfile[]> {
  const key = import.meta.env.VITE_DUPR_API_KEY;
  if (!key) {
    // Mock: return simulated matches
    return name.length > 2
      ? [{ duprId: 'dupr_mock_1', displayName: name, singlesRating: 4.8,
           doublesRating: 5.1, verified: true, memberSince: '2023-01-01' }]
      : [];
  }

  const res = await fetch(`${DUPR_BASE}/players/search?name=${encodeURIComponent(name)}`, {
    headers: { Authorization: `Bearer ${key}` },
  });
  if (!res.ok) throw new Error(`DUPR search failed: ${res.status}`);
  return res.json();
}

/** Fetch a player's full DUPR profile by their DUPR ID. */
export async function getDUPRProfile(duprId: string): Promise<DUPRProfile | null> {
  const key = import.meta.env.VITE_DUPR_API_KEY;
  if (!key) {
    return {
      duprId, displayName: 'Mock Player',
      singlesRating: 4.8, doublesRating: 5.1,
      verified: false, memberSince: '2023-01-01',
    };
  }

  const res = await fetch(`${DUPR_BASE}/players/${duprId}`, {
    headers: { Authorization: `Bearer ${key}` },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`DUPR fetch failed: ${res.status}`);
  return res.json();
}

/** Sync a completed match result to DUPR. */
export async function submitMatchToDUPR(match: DUPRMatch): Promise<DUPRSyncResult> {
  const key = import.meta.env.VITE_DUPR_API_KEY;
  if (!key) {
    console.info('[DUPR] Stub: would submit match', match);
    return { synced: false, duprRating: null, lastSyncAt: new Date().toISOString(),
             error: 'VITE_DUPR_API_KEY not configured' };
  }

  const res = await fetch(`${DUPR_BASE}/matches`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify(match),
  });
  if (!res.ok) {
    return { synced: false, duprRating: null, lastSyncAt: new Date().toISOString(),
             error: `DUPR submit failed: ${res.status}` };
  }

  const data = await res.json();
  return {
    synced: true,
    duprRating: data.newRating ?? null,
    lastSyncAt: new Date().toISOString(),
  };
}

/**
 * Map our internal Elo (2.0–8.0) to approximate DUPR equivalent.
 * DUPR uses 2.0–8.0 with different distribution characteristics.
 * This is a rough approximation — official DUPR is calculated from real match data.
 */
export function internalToDUPRApprox(internalRating: number): number {
  // Both scales are 2.0–8.0; slight compression at extremes
  const normalised = (internalRating - 2.0) / 6.0;
  const dupr       = 2.0 + (normalised * 5.5) + (normalised > 0.8 ? 0.3 : 0);
  return parseFloat(Math.min(8.0, Math.max(2.0, dupr)).toFixed(2));
}
