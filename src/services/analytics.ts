/**
 * Analytics service — wraps Firebase Analytics.
 * All event logging goes through here so switching providers
 * (e.g. Firebase → Mixpanel) only requires changes in this file.
 *
 * Usage:
 *   import { logEvent } from '@/services/analytics';
 *   logEvent('match_completed', { format: 'doubles', winner_rating: 5.2 });
 */

type EventParams = Record<string, string | number | boolean>;

let _analyticsEnabled = false;

/** Call once on app boot (after user consent if needed). */
export async function initAnalytics() {
  if (import.meta.env.VITE_ENABLE_ANALYTICS !== 'true') return;

  try {
    const { getAnalytics, isSupported } = await import('firebase/analytics');
    const { default: app } = await import('./firebase');

    if (await isSupported()) {
      getAnalytics(app);
      _analyticsEnabled = true;
      console.info('[Analytics] Firebase Analytics initialized');
    }
  } catch (err) {
    console.warn('[Analytics] Init failed:', err);
  }
}

export async function logEvent(name: string, params?: EventParams) {
  if (!_analyticsEnabled) return;

  try {
    const { getAnalytics, logEvent: fbLogEvent } = await import('firebase/analytics');
    const { default: app } = await import('./firebase');
    fbLogEvent(getAnalytics(app), name, params);
  } catch { /* silent */ }
}

export async function setUserProperty(key: string, value: string) {
  if (!_analyticsEnabled) return;
  try {
    const { getAnalytics, setUserProperties } = await import('firebase/analytics');
    const { default: app } = await import('./firebase');
    setUserProperties(getAnalytics(app), { [key]: value });
  } catch { /* silent */ }
}

// ── Typed event helpers ───────────────────────────────────────────────────────

export const analytics = {
  screenView:  (name: string) =>
    logEvent('screen_view', { screen_name: name }),

  matchStarted: (format: string) =>
    logEvent('match_started', { format }),

  matchCompleted: (params: { format: string; winner_rating: number; duration_pts: number }) =>
    logEvent('match_completed', params),

  tournamentViewed: (id: string) =>
    logEvent('tournament_viewed', { tournament_id: id }),

  tournamentRegistered: (id: string, format: string) =>
    logEvent('tournament_registered', { tournament_id: id, format }),

  courtViewed: (id: string) =>
    logEvent('court_viewed', { court_id: id }),

  openPlayJoined: (courtId: string) =>
    logEvent('open_play_joined', { court_id: courtId }),

  feedPostCreated: () =>
    logEvent('feed_post_created'),

  searchPerformed: (query: string, result_count: number) =>
    logEvent('search', { search_term: query, result_count }),

  onboardingCompleted: (skill: string, city: string) =>
    logEvent('onboarding_completed', { skill_level: skill, city }),
};

