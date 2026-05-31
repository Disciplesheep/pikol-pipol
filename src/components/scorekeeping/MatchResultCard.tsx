/**
 * Shown after a match ends — displays winner, scores, and rating deltas.
 */
import { Trophy, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import { Card, Avatar, Badge } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import type { MatchCompletionResult } from '@/services/matchCompletion';

interface Props {
  team1Name: string;
  team2Name: string;
  score1: number;
  score2: number;
  result: MatchCompletionResult | null;
  submitting: boolean;
  onPlayAgain: () => void;
  onSubmit: () => void;
  submitted: boolean;
}

export function MatchResultCard({
  team1Name, team2Name, score1, score2,
  result, submitting, onPlayAgain, onSubmit, submitted,
}: Props) {
  const winnerName = score1 > score2 ? team1Name : team2Name;
  const loserName  = score1 > score2 ? team2Name : team1Name;

  return (
    <Card className="space-y-4 border-blush-light bg-gradient-to-b from-blush-muted/50 to-white">
      {/* Winner banner */}
      <div className="text-center">
        <Trophy size={36} className="text-lime mx-auto mb-2"/>
        <h2 className="font-display text-2xl text-navy-dark">{winnerName} wins!</h2>
        <p className="text-4xl font-display font-bold text-navy-dark mt-1">
          {score1} – {score2}
        </p>
        <p className="text-sm text-gray-500 mt-1">{loserName} · {score1 < score2 ? score1 : score2} points</p>
      </div>

      {/* Rating deltas */}
      {result && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Rating Changes</p>
          {result.ratingDeltas.map(rd => (
            <div key={rd.playerId} className="flex items-center gap-3 bg-gray-50 rounded-xl px-3 py-2">
              <Avatar initials={rd.playerName.split(' ').map(n=>n[0]).join('').slice(0,2)} size="sm"/>
              <div className="flex-1">
                <p className="text-sm font-medium text-navy-dark">{rd.playerName}</p>
                <p className="text-xs text-gray-500">{rd.oldRating.toFixed(1)} → {rd.newRating.toFixed(1)}</p>
              </div>
              <div className={`flex items-center gap-1 text-sm font-mono font-bold ${rd.delta > 0 ? 'text-violet' : 'text-red-500'}`}>
                {rd.delta > 0
                  ? <TrendingUp size={14}/>
                  : <TrendingDown size={14}/>}
                {rd.delta > 0 ? '+' : ''}{rd.delta.toFixed(3)}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-2">
        {!submitted ? (
          <Button fullWidth isLoading={submitting} onClick={onSubmit}>
            Save & Update Ratings
          </Button>
        ) : (
          <div className="flex-1">
            <Badge label="Saved ✓" variant="green"/>
          </div>
        )}
        <Button variant="secondary" onClick={onPlayAgain}>
          <RefreshCw size={14}/> Again
        </Button>
      </div>
    </Card>
  );
}
