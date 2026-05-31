export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Pro';
export type MatchFormat = 'singles' | 'doubles';
export type MatchStatus = 'scheduled' | 'live' | 'completed' | 'cancelled';
export type CourtSurface = 'Concrete' | 'Asphalt' | 'Sport Court' | 'Wood';
export type CourtType = 'Indoor' | 'Outdoor';
export type TournamentStatus = 'upcoming' | 'active' | 'completed';
export type TournamentFormat = 'single_elimination' | 'double_elimination' | 'round_robin';
export type FeedItemType = 'match_result' | 'achievement' | 'tournament_result' | 'post' | 'court_checkin';
export type TeamIndex = 0 | 1;
export type ServerNumber = 1 | 2;

export interface Player {
  id: string; name: string; avatar: string;
  rating: number; skillLevel: SkillLevel;
  wins: number; losses: number; totalMatches: number;
  joinedAt: string; location: string;
}
export interface MatchTeam { players: Player[]; score: number; }
export interface Match {
  id: string; format: MatchFormat; status: MatchStatus;
  courtId: string; courtName: string; scheduledAt: string;
  team1: MatchTeam; team2: MatchTeam; winnerId?: string; notes?: string;
}
export interface PointEvent { team: TeamIndex; timestamp: number; scores: [number, number]; }
export interface LiveScoreState {
  matchId: string; scores: [number, number];
  serving: TeamIndex; serverNumber: ServerNumber;
  pointHistory: PointEvent[]; gameOver: boolean;
  winnerId?: TeamIndex; winTo: number;
}
export interface Court {
  id: string; name: string; address: string; city: string;
  lat: number; lng: number; courts: number;
  surface: CourtSurface; type: CourtType;
  lights: boolean; fee: 'Free' | 'Paid'; rating: number; openPlay: boolean;
}
export interface TournamentEntry { id: string; players: Player[]; seed: number; }
export interface BracketMatch {
  id: string; round: number; position: number;
  entry1?: TournamentEntry; entry2?: TournamentEntry;
  score1?: number; score2?: number; winnerId?: string; status: MatchStatus;
}
export interface Tournament {
  id: string; name: string; format: TournamentFormat;
  matchFormat: MatchFormat; status: TournamentStatus;
  startDate: string; endDate: string; location: string;
  entryFee: number; prizePool: number;
  entries: TournamentEntry[]; bracket: BracketMatch[]; maxEntries: number;
}
export interface FeedItem {
  id: string; type: FeedItemType; author: Player;
  content: string; imageUrl?: string;
  likes: number; comments: number; liked: boolean;
  createdAt: string; meta?: Record<string, unknown>;
}
