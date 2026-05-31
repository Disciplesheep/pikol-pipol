import type { AppNotification } from '@/types/notifications';

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1', type: 'match_challenge', read: false,
    title: 'New challenge from Diego Vera',
    body:  'Diego wants to play singles at BGC Pickleball Hub this Saturday.',
    createdAt: '2026-05-26T08:00:00',
    meta: { playerId: 'p8', matchFormat: 'singles' },
  },
  {
    id: 'n2', type: 'match_reminder', read: false,
    title: 'Match in 2 hours',
    body:  'Maya & James vs Diego & Sara · BGC Pickleball Hub · 10:00 AM',
    createdAt: '2026-05-30T08:00:00',
    meta: { matchId: 'm3' },
  },
  {
    id: 'n3', type: 'rating_change', read: true,
    title: 'Rating updated',
    body:  'Your rating increased from 5.0 → 5.2 after your win vs Kira Santos.',
    createdAt: '2026-05-08T14:00:00',
    meta: { delta: '+0.22', newRating: '5.2' },
  },
  {
    id: 'n4', type: 'tournament_update', read: true,
    title: 'Metro Manila Open — bracket updated',
    body:  'The semifinals bracket has been set. You and James face Sara & Diego in the final.',
    createdAt: '2026-05-25T13:00:00',
    meta: { tournamentId: 't1' },
  },
  {
    id: 'n5', type: 'open_play_invite', read: false,
    title: 'Kira Santos invited you to Open Play',
    body:  'Morning session at Makati Paddle Club · Tomorrow · 5:30 AM',
    createdAt: '2026-05-25T20:00:00',
    meta: { courtId: 'c6' },
  },
  {
    id: 'n6', type: 'dispute_resolved', read: true,
    title: 'Score dispute resolved',
    body:  'Your dispute for Match m2 was reviewed. The original score stands.',
    createdAt: '2026-05-06T11:00:00',
    meta: { matchId: 'm2' },
  },
];
