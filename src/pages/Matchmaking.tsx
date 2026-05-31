import { useState } from 'react';
import { Filter, Star } from 'lucide-react';
import { Card, Badge, Avatar } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MOCK_PLAYERS, CURRENT_USER } from '../data/mockPlayers';
import { formatRating, ratingToSkillLevel } from '../utils/rating';
import type { Player, SkillLevel } from '../types';

type FilterLevel = 'all' | SkillLevel;
type SortKey = 'rating' | 'winRate' | 'name';

function PlayerCard({ player, onChallenge }: { player: Player; onChallenge: (p: Player) => void }) {
  const winRate = Math.round((player.wins / (player.totalMatches || 1)) * 100);
  const ratingDiff = Math.abs(player.rating - CURRENT_USER.rating);
  const matchQuality = ratingDiff < 0.5 ? 'Great match' : ratingDiff < 1.0 ? 'Good match' : 'Stretch match';
  const matchVariant = ratingDiff < 0.5 ? 'green' : ratingDiff < 1.0 ? 'amber' : 'blue';

  return (
    <Card className="flex items-start gap-4">
      <Avatar initials={player.avatar} size="lg"/>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-display font-semibold text-base text-navy-dark">{player.name}</p>
            <p className="text-xs text-gray-500">{player.location}</p>
          </div>
          <Badge label={matchQuality} variant={matchVariant as 'green'|'amber'|'blue'}/>
        </div>

        <div className="flex items-center gap-3 mt-2 flex-wrap">
          <div className="flex items-center gap-1">
            <Star size={13} className="text-blush-dark" fill="currentColor"/>
            <span className="text-sm font-display font-bold text-navy-dark">{formatRating(player.rating)}</span>
            <span className="text-xs text-gray-500">{ratingToSkillLevel(player.rating)}</span>
          </div>
          <span className="text-xs text-gray-400">·</span>
          <span className="text-xs text-gray-600">{winRate}% win rate</span>
          <span className="text-xs text-gray-400">·</span>
          <span className="text-xs text-gray-600">{player.totalMatches} matches</span>
        </div>

        <div className="mt-3">
          <Button size="sm" onClick={() => onChallenge(player)} variant="secondary">
            Challenge to match
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default function Matchmaking() {
  const [levelFilter, setLevelFilter] = useState<FilterLevel>('all');
  const [sortBy, setSortBy] = useState<SortKey>('rating');
  const [challenged, setChallenged] = useState<Player | null>(null);

  const others = MOCK_PLAYERS.filter(p => p.id !== CURRENT_USER.id);

  const filtered = others
    .filter(p => levelFilter === 'all' || p.skillLevel === levelFilter)
    .sort((a, b) => {
      if (sortBy === 'rating')   return b.rating - a.rating;
      if (sortBy === 'winRate')  return (b.wins / (b.totalMatches||1)) - (a.wins / (a.totalMatches||1));
      return a.name.localeCompare(b.name);
    });

  // Split into "near your level" and "others"
  const nearLevel = filtered.filter(p => Math.abs(p.rating - CURRENT_USER.rating) <= 1.0);
  const others2   = filtered.filter(p => Math.abs(p.rating - CURRENT_USER.rating)  > 1.0);

  function handleChallenge(player: Player) {
    setChallenged(player);
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-3xl text-navy-dark">Find Players</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Your rating: <span className="font-semibold text-navy-dark">{formatRating(CURRENT_USER.rating)}</span>
          {' '}· {ratingToSkillLevel(CURRENT_USER.rating)}
        </p>
      </div>

      {/* ── Filters ─────────────────────────────────────────────── */}
      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <Filter size={15} className="text-violet"/>
          <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">Filters</span>
        </div>

        <div>
          <p className="text-xs text-gray-500 mb-2">Skill Level</p>
          <div className="flex flex-wrap gap-2">
            {(['all', 'Beginner', 'Intermediate', 'Advanced', 'Pro'] as FilterLevel[]).map(l => (
              <button key={l} onClick={() => setLevelFilter(l)}
                className={'px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all ' +
                  (levelFilter===l ? 'bg-navy-dark text-white' : 'bg-gray-100 text-gray-600 hover:bg-violet-muted/10 hover:text-navy-dark')}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-gray-500 mb-2">Sort By</p>
          <div className="flex gap-2">
            {([['rating','Rating'],['winRate','Win Rate'],['name','Name']] as [SortKey,string][]).map(([k,label]) => (
              <button key={k} onClick={() => setSortBy(k)}
                className={'px-3 py-1.5 rounded-full text-xs font-medium transition-all ' +
                  (sortBy===k ? 'bg-navy-dark text-white' : 'bg-gray-100 text-gray-600 hover:bg-violet-muted/10 hover:text-navy-dark')}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* ── Near your level ──────────────────────────────────────── */}
      {nearLevel.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-3">
            <h2 className="font-display text-lg text-navy-dark">Near Your Level</h2>
            <Badge label={`±1.0 rating`} variant="green"/>
          </div>
          <div className="space-y-3">
            {nearLevel.map(p => <PlayerCard key={p.id} player={p} onChallenge={handleChallenge}/>)}
          </div>
        </section>
      )}

      {/* ── Others ───────────────────────────────────────────────── */}
      {others2.length > 0 && (
        <section>
          <h2 className="font-display text-lg text-navy-dark mb-3">Other Players</h2>
          <div className="space-y-3">
            {others2.map(p => <PlayerCard key={p.id} player={p} onChallenge={handleChallenge}/>)}
          </div>
        </section>
      )}

      {filtered.length === 0 && (
        <Card>
          <div className="text-center py-8">
            <p className="text-4xl mb-3">🏓</p>
            <p className="font-display text-lg text-navy-dark">No players found</p>
            <p className="text-sm text-gray-500 mt-1">Try a different skill level filter</p>
          </div>
        </Card>
      )}

      {/* ── Challenge modal ──────────────────────────────────────── */}
      {challenged && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end md:items-center justify-center p-4">
          <Card className="w-full max-w-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-navy-dark">Send Challenge</h2>
              <button onClick={() => setChallenged(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <div className="flex items-center gap-3 bg-violet-muted/10 rounded-xl p-3">
              <Avatar initials={challenged.avatar} size="md"/>
              <div>
                <p className="font-semibold text-sm text-navy-dark">{challenged.name}</p>
                <p className="text-xs text-gray-500">{formatRating(challenged.rating)} · {ratingToSkillLevel(challenged.rating)}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">This will send a match request to <strong>{challenged.name.split(' ')[0]}</strong>. They can accept or decline.</p>
            <div className="flex gap-2">
              <Button variant="secondary" fullWidth onClick={() => setChallenged(null)}>Cancel</Button>
              <Button fullWidth onClick={() => { alert('Challenge sent to ' + challenged.name + '!'); setChallenged(null); }}>Send Challenge</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}


