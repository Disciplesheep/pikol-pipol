import type { Match } from '../types';
import { MOCK_PLAYERS } from './mockPlayers';
const [maya,james,sara,ben,kira,marco,lena,diego] = MOCK_PLAYERS;
export const MOCK_MATCHES: Match[] = [
  { id:'m1', format:'doubles', status:'completed', courtId:'c1', courtName:'Acacia Pickleball Complex', scheduledAt:'2026-05-08T09:00:00', team1:{players:[maya,james],score:11}, team2:{players:[kira,lena],score:7},  winnerId:'1' },
  { id:'m2', format:'singles', status:'completed', courtId:'c2', courtName:'BGC Pickleball Hub',        scheduledAt:'2026-05-07T14:00:00', team1:{players:[sara],score:11},       team2:{players:[maya],score:9},        winnerId:'1' },
  { id:'m3', format:'doubles', status:'scheduled', courtId:'c2', courtName:'BGC Pickleball Hub',        scheduledAt:'2026-05-30T10:00:00', team1:{players:[maya,james],score:0},  team2:{players:[diego,sara],score:0},  notes:'Best of 3 to 11' },
  { id:'m4', format:'singles', status:'scheduled', courtId:'c4', courtName:'Ortigas Pickleball Center', scheduledAt:'2026-05-31T16:00:00', team1:{players:[maya],score:0},        team2:{players:[kira],score:0} },
  { id:'m5', format:'doubles', status:'completed', courtId:'c6', courtName:'Makati Paddle Club',        scheduledAt:'2026-05-05T11:00:00', team1:{players:[maya,lena],score:11},  team2:{players:[ben,marco],score:4},   winnerId:'1' },
  { id:'m6', format:'singles', status:'live',      courtId:'c1', courtName:'Acacia Pickleball Complex', scheduledAt:'2026-05-25T09:30:00', team1:{players:[diego],score:8},       team2:{players:[kira],score:6} },
];
export const getMatchesByPlayer = (pid: string) => MOCK_MATCHES.filter(m => m.team1.players.some(p=>p.id===pid)||m.team2.players.some(p=>p.id===pid));
export const getUpcomingMatches = () => MOCK_MATCHES.filter(m=>m.status==='scheduled').sort((a,b)=>new Date(a.scheduledAt).getTime()-new Date(b.scheduledAt).getTime());
