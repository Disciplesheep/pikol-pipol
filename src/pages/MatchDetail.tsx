import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, Clock, MapPin, Trophy } from 'lucide-react';
import { DisputeModal } from '@/components/scorekeeping/DisputeModal';
import { Card, Badge, Avatar } from '../components/ui/Card';
import { MOCK_MATCHES } from '../data/mockMatches';
import { format } from '../utils/date';
import type { MatchStatus } from '../types';

const SV: Record<MatchStatus,'green'|'amber'|'gray'|'red'> = { scheduled:'amber', live:'green', completed:'gray', cancelled:'red' };

export default function MatchDetail() {
  const [showDispute, setShowDispute] = useState(false);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const match = MOCK_MATCHES.find(m => m.id === id);

  if (!match) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">🏓</p>
        <p className="font-display text-xl text-navy-dark">Match not found</p>
        <button onClick={() => navigate('/schedule')} className="mt-4 text-sm text-violet hover:underline">← Back to Schedule</button>
      </div>
    );
  }

  const team1Won = match.winnerId === '1';
  const team2Won = match.winnerId === '2';

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:border-navy-muted transition-all">
          <ArrowLeft size={18}/>
        </button>
        <h1 className="font-display text-2xl text-navy-dark">Match Detail</h1>
      </div>

      {/* ── Score card ─────────────────────────────────────────────── */}
      <Card className={match.status === 'live' ? 'bg-navy-dark border-violet' : ''}>
        <div className="flex items-center justify-between mb-4">
          <Badge label={match.status} variant={SV[match.status]} dot/>
          <Badge label={match.format} variant="blue"/>
          {match.status === 'live' && <span className="text-xs text-lime animate-pulse font-medium">● LIVE</span>}
        </div>

        <div className="grid grid-cols-3 items-center gap-2">
          {/* Team 1 */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-2 flex-wrap">
              {match.team1.players.map(p => <Avatar key={p.id} initials={p.avatar} size="md" className={team1Won ? '!bg-lime' : ''}/>)}
            </div>
            <p className={`font-body font-semibold text-sm ${match.status==='live' ? 'text-white' : 'text-navy-dark'}`}>
              {match.team1.players.map(p => p.name.split(' ')[0]).join(' & ')}
            </p>
            {match.team1.players.map(p => (
              <p key={p.id} className={`text-xs ${match.status==='live' ? 'text-navy-muted' : 'text-gray-500'}`}>
                {p.rating.toFixed(1)} rating
              </p>
            ))}
            {team1Won && <p className="text-xs text-lime font-medium mt-1 flex items-center justify-center gap-1"><Trophy size={11}/>Winner</p>}
          </div>

          {/* Score */}
          <div className="text-center">
            <p className={`font-display text-5xl font-bold ${match.status==='live' ? 'text-white' : 'text-navy-dark'}`}>
              {match.team1.score}
            </p>
            <p className={`text-sm my-1 ${match.status==='live' ? 'text-navy-muted' : 'text-gray-400'}`}>—</p>
            <p className={`font-display text-5xl font-bold ${match.status==='live' ? 'text-white' : 'text-navy-dark'}`}>
              {match.team2.score}
            </p>
          </div>

          {/* Team 2 */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-2 flex-wrap">
              {match.team2.players.map(p => <Avatar key={p.id} initials={p.avatar} size="md" className={team2Won ? '!bg-lime' : ''}/>)}
            </div>
            <p className={`font-body font-semibold text-sm ${match.status==='live' ? 'text-white' : 'text-navy-dark'}`}>
              {match.team2.players.map(p => p.name.split(' ')[0]).join(' & ')}
            </p>
            {match.team2.players.map(p => (
              <p key={p.id} className={`text-xs ${match.status==='live' ? 'text-navy-muted' : 'text-gray-500'}`}>
                {p.rating.toFixed(1)} rating
              </p>
            ))}
            {team2Won && <p className="text-xs text-lime font-medium mt-1 flex items-center justify-center gap-1"><Trophy size={11}/>Winner</p>}
          </div>
        </div>
      </Card>

      {/* ── Match details ────────────────────────────────────────── */}
      <Card>
        <h2 className="font-display text-lg text-navy-dark mb-3">Match Info</h2>
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 rounded-xl bg-violet-muted/10 flex items-center justify-center flex-shrink-0">
              <Clock size={15} className="text-violet"/>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Scheduled</p>
              <p className="font-medium text-navy-dark">{format(match.scheduledAt)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 rounded-xl bg-violet-muted/10 flex items-center justify-center flex-shrink-0">
              <MapPin size={15} className="text-violet"/>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Court</p>
              <p className="font-medium text-navy-dark">{match.courtName}</p>
            </div>
          </div>
        </div>
        {match.notes && (
          <div className="mt-3 bg-violet-muted/10 rounded-xl p-3">
            <p className="text-xs text-navy-dark font-medium mb-1">Notes</p>
            <p className="text-sm text-gray-700">{match.notes}</p>
          </div>
        )}
      </Card>

      {/* ── Players ──────────────────────────────────────────────── */}
      <Card>
        <h2 className="font-display text-lg text-navy-dark mb-3">Players</h2>
        <div className="space-y-3">
          {[...match.team1.players, ...match.team2.players].map((player, i) => {
            const isTeam1 = i < match.team1.players.length;
            const won = isTeam1 ? team1Won : team2Won;
            return (
              <div key={player.id} className="flex items-center gap-3">
                <Avatar initials={player.avatar} size="md" className={won ? '!bg-lime' : ''}/>
                <div className="flex-1">
                  <p className="font-medium text-sm text-navy-dark">{player.name}</p>
                  <p className="text-xs text-gray-500">{player.rating.toFixed(1)} rating · {player.skillLevel}</p>
                </div>
                <Badge label={isTeam1 ? 'Team 1' : 'Team 2'} variant={isTeam1 ? 'green' : 'blue'}/>
                {match.status === 'completed' && (
                  <Badge label={won ? 'W' : 'L'} variant={won ? 'green' : 'red'}/>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {showDispute && (
        <DisputeModal match={match} onClose={() => setShowDispute(false)}/>
      )}
    </div>
  );
}



