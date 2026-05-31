/**
 * Match Completion Service
 *
 * Called when a live match ends (gameOver = true in useScorekeeping).
 * Orchestrates:
 *   1. Write final score to Firestore
 *   2. Recalculate ratings for both players/teams
 *   3. Update player documents with new ratings
 *   4. Post a match result card to the social feed
 *
 * In mock mode (no Firebase), returns simulated results for the UI.
 */
import {
  doc, writeBatch, serverTimestamp, collection, addDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { calculateNewRating } from '@/utils/rating';
import type { Match, Player, FeedItemType } from '@/types';

export interface MatchCompletionResult {
  winnerId: '1' | '2';
  ratingDeltas: {
    playerId: string;
    playerName: string;
    oldRating: number;
    newRating: number;
    delta: number;
  }[];
}

/**
 * Complete a match: update scores, ratings, and post to feed.
 * @param match     The completed match object
 * @param score1    Final score for team 1
 * @param score2    Final score for team 2
 */
export async function completeMatch(
  match: Match,
  score1: number,
  score2: number,
): Promise<MatchCompletionResult> {
  const winnerId = score1 > score2 ? '1' : '2';
  const winningTeam = winnerId === '1' ? match.team1 : match.team2;
  const losingTeam  = winnerId === '1' ? match.team2 : match.team1;

  // Average team rating for doubles
  const avgRating = (players: Player[]) =>
    players.reduce((sum, p) => sum + p.rating, 0) / players.length;

  const winnerAvgRating = avgRating(winningTeam.players);
  const loserAvgRating  = avgRating(losingTeam.players);

  // Calculate new ratings for all players
  const ratingDeltas: MatchCompletionResult['ratingDeltas'] = [];

  for (const player of winningTeam.players) {
    const { newRating, delta } = calculateNewRating(
      player.rating, loserAvgRating, true, player.totalMatches,
    );
    ratingDeltas.push({ playerId: player.id, playerName: player.name, oldRating: player.rating, newRating, delta });
  }
  for (const player of losingTeam.players) {
    const { newRating, delta } = calculateNewRating(
      player.rating, winnerAvgRating, false, player.totalMatches,
    );
    ratingDeltas.push({ playerId: player.id, playerName: player.name, oldRating: player.rating, newRating, delta });
  }

  // ── Write to Firestore (batch) ───────────────────────────────────────────
  try {
    const batch = writeBatch(db);

    // 1. Update match document
    batch.update(doc(db, 'matches', match.id), {
      status:       'completed',
      winnerId,
      'team1.score': score1,
      'team2.score': score2,
      completedAt:  serverTimestamp(),
    });

    // 2. Update each player's rating, wins/losses, totalMatches
    const allPlayers = [...match.team1.players, ...match.team2.players];
    for (const player of allPlayers) {
      const rd    = ratingDeltas.find(r => r.playerId === player.id)!;
      const isWin = winningTeam.players.some(p => p.id === player.id);
      batch.update(doc(db, 'players', player.id), {
        rating:       rd.newRating,
        wins:         player.wins   + (isWin ? 1 : 0),
        losses:       player.losses + (isWin ? 0 : 1),
        totalMatches: player.totalMatches + 1,
        updatedAt:    serverTimestamp(),
      });
    }

    // 3. Post to social feed
    const winnerNames = winningTeam.players.map(p => p.name.split(' ')[0]).join(' & ');
    const loserNames  = losingTeam.players.map(p =>  p.name.split(' ')[0]).join(' & ');
    const feedContent = `${winnerNames} def. ${loserNames} ${score1 > score2 ? score1+'-'+score2 : score2+'-'+score1} at ${match.courtName}`;

    await addDoc(collection(db, 'feed'), {
      type:      'match_result' as FeedItemType,
      authorId:  winningTeam.players[0].id,
      content:   feedContent,
      matchId:   match.id,
      likes:     0,
      comments:  0,
      createdAt: serverTimestamp(),
    });

    await batch.commit();
  } catch (err) {
    // Graceful degradation — return results even if Firestore write fails
    console.warn('[matchCompletion] Firestore write failed, returning local results:', err);
  }

  return { winnerId, ratingDeltas };
}

