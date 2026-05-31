export type NotificationType =
  | 'match_challenge'
  | 'match_reminder'
  | 'match_result'
  | 'tournament_update'
  | 'rating_change'
  | 'dispute_resolved'
  | 'open_play_invite';

export interface AppNotification {
  id:        string;
  type:      NotificationType;
  title:     string;
  body:      string;
  read:      boolean;
  createdAt: string;
  meta?:     Record<string, string>;
}
