import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, Activity, Trophy, Calendar, Target } from 'lucide-react';
import { Card, StatCard, Badge, Avatar } from '../components/ui/Card';
import { CURRENT_USER, MOCK_PLAYERS } from '../data/mockPlayers';
import { getMatchesByPlayer } from '../data/mockMatches';
import { formatRating, ratingToSkillLevel, ratingProgress, calculateNewRating, RATING_MIN, RATING_MAX } from '../utils/rating';
import { formatDateOnly } from '../utils/date';

const HISTORY = [
  { date:'2026-04-01', rating:4.8, delta:0.12,  opponent:'Ben Cruz',   won:true  },
  { date:'2026-04-10', rating:4.9, delta:0.08,  opponent:'Marco Diaz', won:true  },
  { date:'2026-04-18', rating:5.0, delta:0.10,  opponent:'Lena Park',  won:true  },
  { date:'2026-04-25', rating:4.9, delta:-0.08, opponent:'Sara Lopez', won:false },
  { date:'2026-05-02', rating:5.1, delta:0.18,  opponent:'James Tan',  won:true  },
  { date:'2026-05-07', rating:5.0, delta:-0.12, opponent:'Sara Lopez', won:false },
  { date:'2026-05-08', rating:5.2, delta:0.22,  opponent:'Kira Santos',won:true  },
];

export default function Profile() {
  const navigate = useNavigate();
  const matches = getMatchesByPlayer(CURRENT_USER.id);
  const winRate = Math.round((CURRENT_USER.wins / (CURRENT_USER.totalMatches||1)) * 100);
  const leaderboard = [...MOCK_PLAYERS].sort((a,b) => b.rating - a.rating);
  const hypoWin  = calculateNewRating(CURRENT_USER.rating, 5.5, true,  CURRENT_USER.totalMatches);
  const hypoLoss = calculateNewRating(CURRENT_USER.rating, 4.5, false, CURRENT_USER.totalMatches);
  const pct = ratingProgress(CURRENT_USER.rating);

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-navy-dark to-navy-deeper border-violet">
        <div className="flex items-start gap-4">
          <Avatar initials={CURRENT_USER.avatar} size="lg" className="!bg-lime"/>
          <div className="flex-1">
            <h1 className="font-display text-2xl text-white">{CURRENT_USER.name}</h1>
            <p className="text-violet-muted/20 text-sm">{CURRENT_USER.location}</p>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Badge label={ratingToSkillLevel(CURRENT_USER.rating)} variant="amber"/>
              <Badge label={CURRENT_USER.totalMatches + ' matches'} variant="gray"/>
            </div>
          </div>
        </div>
        <div className="mt-4 bg-white/10 rounded-xl p-3">
          <div className="flex justify-between text-xs text-navy-muted mb-1">
            <span>{RATING_MIN} Beginner</span><span>Pro {RATING_MAX}</span>
          </div>
          <div className="h-3 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-violet-muted to-lime rounded-full transition-all" style={{ width: pct + '%' }}/>
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs text-navy-muted">2.0</span>
            <span className="text-xs font-semibold text-white">{formatRating(CURRENT_USER.rating)} · {ratingToSkillLevel(CURRENT_USER.rating)}</span>
            <span className="text-xs text-navy-muted">8.0</span>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Rating"   value={formatRating(CURRENT_USER.rating)} sub="internal" icon={<Activity size={18}/>}/>
        <StatCard label="Win Rate" value={winRate + '%'} sub={CURRENT_USER.wins + 'W'} icon={<Trophy size={18}/>}/>
        <StatCard label="Matches"  value={CURRENT_USER.totalMatches} sub="all time" icon={<Calendar size={18}/>}/>
        <StatCard label="Streak"   value="3W" sub="current" icon={<Target size={18}/>}/>
      </div>

      <Card>
        <h2 className="font-display text-lg text-navy-dark mb-4">Rating History</h2>
        <div className="space-y-2">
          {[...HISTORY].reverse().map((ev, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={'w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ' + (ev.won ? 'bg-violet-muted/20' : 'bg-red-100')}>
                {ev.won ? <TrendingUp size={13} className="text-violet"/> : <TrendingDown size={13} className="text-red-500"/>}
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-navy-dark">{ev.won ? 'Win' : 'Loss'} vs {ev.opponent}</p>
                <p className="text-xs text-gray-400">{formatDateOnly(ev.date)}</p>
              </div>
              <div className="text-right">
                <p className={'text-xs font-mono font-bold ' + (ev.delta > 0 ? 'text-violet' : 'text-red-500')}>
                  {ev.delta > 0 ? '+' : ''}{ev.delta.toFixed(2)}
                </p>
                <p className="text-xs text-gray-500 font-mono">{formatRating(ev.rating)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Next match projection</p>
          <div className="flex gap-3">
            <div className="flex-1 bg-violet-muted/10 rounded-xl p-2 text-center">
              <p className="text-xs text-gray-500">If you win</p>
              <p className="font-display font-bold text-navy-dark">{formatRating(hypoWin.newRating)}</p>
              <p className="text-xs text-violet font-mono">+{hypoWin.delta.toFixed(3)}</p>
            </div>
            <div className="flex-1 bg-red-50 rounded-xl p-2 text-center">
              <p className="text-xs text-gray-500">If you lose</p>
              <p className="font-display font-bold text-red-600">{formatRating(hypoLoss.newRating)}</p>
              <p className="text-xs text-red-500 font-mono">{hypoLoss.delta.toFixed(3)}</p>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-lg text-navy-dark mb-4">Leaderboard</h2>
        <div className="divide-y divide-gray-100">
          {leaderboard.map((player, i) => (
            // eslint-disable-next-line
            <button key={player.id} onClick={() => navigate(`/players/${player.id}`)} className={'w-full flex items-center gap-3 py-2 hover:bg-gray-50 rounded-xl transition-all ' + (player.id===CURRENT_USER.id ? 'bg-violet-muted/10 -mx-4 px-4' : '')}>
              <span className={'w-6 text-center font-mono text-sm font-bold flex-shrink-0 ' + (i<3 ? 'text-blush-dark' : 'text-gray-400')}>
                {i===0 ? '🥇' : i===1 ? '🥈' : i===2 ? '🥉' : i+1}
              </span>
              <Avatar initials={player.avatar} size="sm"/>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-navy-dark truncate">{player.name} {player.id===CURRENT_USER.id && <span className="text-violet-muted text-xs">(you)</span>}</p>
                <p className="text-xs text-gray-500">{player.wins}W · {player.losses}L</p>
              </div>
              <span className="font-display font-bold text-navy-dark text-sm">{formatRating(player.rating)}</span>
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-lg text-navy-dark mb-4">Recent Matches</h2>
        <div className="space-y-3">
          {matches.slice(0,4).map(match => {
            const in1 = match.team1.players.some(p=>p.id===CURRENT_USER.id);
            const myScore = in1 ? match.team1.score : match.team2.score;
            const opScore = in1 ? match.team2.score : match.team1.score;
            const won = match.winnerId===(in1?'1':'2');
            const opps = (in1 ? match.team2 : match.team1).players;
            return (
              <div key={match.id} className="flex items-center gap-3">
                <div className={'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 ' + (match.status==='completed' ? (won ? 'bg-violet' : 'bg-red-500') : 'bg-gray-300')}>
                  {match.status==='completed' ? (won?'W':'L') : '–'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy-dark truncate">vs {opps.map(p=>p.name.split(' ')[0]).join(' & ')}</p>
                  <p className="text-xs text-gray-500">{match.courtName}</p>
                </div>
                {match.status==='completed' && <span className="font-display font-bold text-sm text-navy-dark">{myScore} – {opScore}</span>}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}


