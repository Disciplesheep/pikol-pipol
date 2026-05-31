/**
 * LiveMatchBanner — real-time score display for a single live match.
 * Uses new Pikol Pipol palette: navy base, lime accents, fire for live.
 */
import { Link } from 'react-router-dom';
import { Radio } from 'lucide-react';
import { useRealtimeMatch } from '@/hooks/useRealtimeMatch';

interface Props { matchId: string; }

export function LiveMatchBanner({ matchId }: Props) {
  const { match, connected } = useRealtimeMatch(matchId);
  if (!match) return null;

  const isLive = match.status === 'live';
  const t1 = match.team1.players[0].name.split(' ')[0];
  const t2 = match.team2.players[0].name.split(' ')[0];

  return (
    <Link to={`/schedule/${matchId}`}>
      {/* Navy-dark card with subtle violet border */}
      <div className="bg-navy-dark rounded-2xl overflow-hidden border border-navy">
        <div className="px-4 py-3">
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {isLive ? (
                <>
                  <Radio size={13} className="text-fire animate-pulse"/>
                  <span className="text-xs font-semibold text-fire uppercase tracking-wider">Live</span>
                </>
              ) : (
                <span className="text-xs font-semibold text-lime uppercase tracking-wider">Final</span>
              )}
              <span className="text-xs text-navy-muted">{match.courtName}</span>
            </div>
            {connected && isLive && (
              <span className="flex items-center gap-1 text-[10px] text-navy-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-fire animate-ping"/>
                live data
              </span>
            )}
          </div>

          {/* Score */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-white font-display font-semibold text-base">{t1}</p>
              {match.format === 'doubles' && (
                <p className="text-navy-muted text-xs">{match.team1.players[1]?.name.split(' ')[0]}</p>
              )}
            </div>

            <div className="text-center px-4">
              <p className="font-display text-3xl font-bold text-white">
                {match.team1.score}
                <span className="text-navy-muted mx-1">–</span>
                {match.team2.score}
              </p>
              {match.winnerId && (
                <p className="text-xs text-lime mt-0.5">
                  {match.winnerId === '1' ? t1 : t2} wins
                </p>
              )}
            </div>

            <div className="flex-1 text-right">
              <p className="text-white font-display font-semibold text-base">{t2}</p>
              {match.format === 'doubles' && (
                <p className="text-navy-muted text-xs">{match.team2.players[1]?.name.split(' ')[0]}</p>
              )}
            </div>
          </div>
        </div>

        {/* Progress bar — lime for team1 score */}
        {isLive && (
          <div className="h-1 bg-navy flex">
            <div
              className="h-full bg-lime transition-all duration-700"
              style={{ width: `${(match.team1.score / 11) * 100}%` }}
            />
          </div>
        )}
      </div>
    </Link>
  );
}
