import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trophy, Calendar, Target, MessageCircle, UserPlus } from 'lucide-react';
import { Card, StatCard, Badge, Avatar } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MOCK_PLAYERS, CURRENT_USER } from '@/data/mockPlayers';
import { getMatchesByPlayer } from '@/data/mockMatches';
import { formatRating, ratingToSkillLevel, ratingProgress, RATING_MIN, RATING_MAX } from '@/utils/rating';
import { format } from '@/utils/date';
import { useToast } from '@/store/uiStore';

export default function PlayerProfile() {
  const { id }   = useParams<{ id: string }>();
  const navigate  = useNavigate();
  const toast     = useToast();

  const player  = MOCK_PLAYERS.find(p => p.id === id);
  const isMe    = player?.id === CURRENT_USER.id;
  const matches = player ? getMatchesByPlayer(player.id).slice(0, 5) : [];

  if (!player) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">🏓</p>
        <p className="font-display text-xl text-navy-dark dark:text-white">Player not found</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 text-sm text-violet hover:underline"
        >
          ← Go back
        </button>
      </div>
    );
  }

  const winRate = Math.round((player.wins / (player.totalMatches || 1)) * 100);
  const pct     = ratingProgress(player.rating);

  function handleChallenge() {
    // Use double quotes inside the template literal to avoid apostrophe conflict
    const firstName = player?.name.split(' ')[0] ?? 'Player';
    toast.success(`Challenge sent to ${firstName}!`, "They'll get a notification");
    // TODO: write challenge request to Firestore
  }

  return (
    <div className="space-y-5">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-violet hover:underline"
      >
        <ArrowLeft size={15}/> Back
      </button>

      {/* Hero card */}
      <Card className="bg-gradient-to-br from-navy-dark to-navy-deeper border-violet">
        <div className="flex items-start gap-4">
          <Avatar initials={player.avatar} size="lg" className="!bg-lime"/>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h1 className="font-display text-2xl text-white">{player.name}</h1>
                <p className="text-violet-muted/20 text-sm">{player.location}</p>
              </div>
              {isMe && <Badge label="You" variant="amber"/>}
            </div>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Badge label={ratingToSkillLevel(player.rating)} variant="amber"/>
              <Badge label={`${player.totalMatches} matches`} variant="gray"/>
            </div>
          </div>
        </div>

        {/* Rating bar */}
        <div className="mt-4 bg-white/10 rounded-xl p-3">
          <div className="flex justify-between text-xs text-navy-muted mb-1">
            <span>{RATING_MIN}</span><span>{RATING_MAX}</span>
          </div>
          <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-muted to-lime rounded-full"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="text-center text-white font-display font-bold mt-1 text-sm">
            {formatRating(player.rating)} · {ratingToSkillLevel(player.rating)}
          </p>
        </div>

        {/* Actions */}
        {!isMe ? (
          <div className="flex gap-2 mt-4">
            <Button
              size="sm"
              onClick={handleChallenge}
              className="!bg-lime !text-white hover:!bg-blush-dark flex-1"
            >
              <Target size={14}/> Challenge
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="!bg-white/10 !text-white hover:!bg-white/20 flex-1"
              onClick={() => toast.info('Messaging coming in v0.2.0')}
            >
              <MessageCircle size={14}/> Message
            </Button>
          </div>
        ) : (
          <Button
            size="sm"
            variant="secondary"
            className="!bg-white/10 !text-white hover:!bg-white/20 mt-4 w-full"
            onClick={() => navigate('/settings')}
          >
            Edit Profile
          </Button>
        )}
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Rating"   value={formatRating(player.rating)} sub="internal"   icon={<Target size={18}/>}/>
        <StatCard label="Win Rate" value={`${winRate}%`} sub={`${player.wins}W · ${player.losses}L`} icon={<Trophy size={18}/>}/>
        <StatCard label="Matches"  value={player.totalMatches} sub="all time"            icon={<Calendar size={18}/>}/>
        <StatCard label="Joined"   value={new Date(player.joinedAt).getFullYear().toString()} sub={format(player.joinedAt)} icon={<UserPlus size={18}/>}/>
      </div>

      {/* Recent matches */}
      <Card>
        <h2 className="font-display text-lg text-navy-dark dark:text-white mb-4">Recent Matches</h2>
        {matches.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">No matches yet</p>
        ) : (
          <div className="space-y-3">
            {matches.map(match => {
              const inTeam1 = match.team1.players.some(p => p.id === player.id);
              const myScore = inTeam1 ? match.team1.score : match.team2.score;
              const opScore = inTeam1 ? match.team2.score : match.team1.score;
              const won     = match.winnerId === (inTeam1 ? '1' : '2');
              const opps    = (inTeam1 ? match.team2 : match.team1).players;
              return (
                <div key={match.id} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 ${
                    match.status === 'completed' ? (won ? 'bg-violet' : 'bg-red-500') : 'bg-gray-300'
                  }`}>
                    {match.status === 'completed' ? (won ? 'W' : 'L') : '–'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-navy-dark dark:text-white truncate">
                      vs {opps.map(p => p.name.split(' ')[0]).join(' & ')}
                    </p>
                    <p className="text-xs text-gray-500">{match.courtName} · {format(match.scheduledAt)}</p>
                  </div>
                  {match.status === 'completed' && (
                    <span className="font-display font-bold text-sm text-navy-dark dark:text-white">
                      {myScore}–{opScore}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}

