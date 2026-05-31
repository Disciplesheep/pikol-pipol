import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon, X, MapPin, Trophy, Users } from 'lucide-react';
import { Card, Badge, Avatar } from '@/components/ui/Card';
import { analytics } from '@/services/analytics';
import { MOCK_PLAYERS } from '@/data/mockPlayers';
import { MOCK_COURTS } from '@/data/mockCourts';
import { MOCK_TOURNAMENTS } from '@/data/mockTournaments';
import { formatRating } from '@/utils/rating';

type ResultType = 'player' | 'court' | 'tournament';

interface SearchResult {
  id:      string;
  type:    ResultType;
  title:   string;
  sub:     string;
  badge?:  string;
  href:    string;
}

export default function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const results = useMemo((): SearchResult[] => {
    const q = query.toLowerCase().trim();
    if (!q) return [];

    const players: SearchResult[] = MOCK_PLAYERS
      .filter(p => p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q))
      .map(p => ({
        id: p.id, type: 'player',
        title: p.name,
        sub:   `${formatRating(p.rating)} rating · ${p.location}`,
        badge: p.skillLevel,
        href:  `/profile`,
      }));

    const courts: SearchResult[] = MOCK_COURTS
      .filter(c => c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q))
      .map(c => ({
        id: c.id, type: 'court',
        title: c.name,
        sub:   `${c.city} · ${c.courts} courts · ${c.fee}`,
        badge: c.type,
        href:  `/courts`,
      }));

    const tournaments: SearchResult[] = MOCK_TOURNAMENTS
      .filter(t => t.name.toLowerCase().includes(q) || t.location.toLowerCase().includes(q))
      .map(t => ({
        id: t.id, type: 'tournament',
        title: t.name,
        sub:   `${t.location} · ₱${t.prizePool.toLocaleString()} prize`,
        badge: t.status,
        href:  `/tournaments`,
      }));

    return [...players, ...courts, ...tournaments].slice(0, 15);
  }, [query]);

  const icons: Record<ResultType, React.ReactNode> = {
    player:     <Users size={16} className="text-violet"/>,
    court:      <MapPin size={16} className="text-blush-dark"/>,
    tournament: <Trophy size={16} className="text-violet"/>,
  };

  const sections: [ResultType, string][] = [
    ['player',     'Players'],
    ['court',      'Courts'],
    ['tournament', 'Tournaments'],
  ];

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl text-navy-dark">Search</h1>

      {/* Search bar */}
      <div className="relative">
        <SearchIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
        <input
          autoFocus
          type="search"
          value={query}
          onChange={e => { setQuery(e.target.value); if (e.target.value.length > 2) analytics.searchPerformed(e.target.value, results.length); }}
          placeholder="Players, courts, tournaments…"
          className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted bg-white"
        />
        {query && (
          <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <X size={16}/>
          </button>
        )}
      </div>

      {/* Empty / initial state */}
      {!query && (
        <Card>
          <div className="text-center py-8">
            <SearchIcon size={32} className="text-gray-300 mx-auto mb-3"/>
            <p className="text-sm text-gray-500">Search across players, courts, and tournaments</p>
          </div>
        </Card>
      )}

      {/* No results */}
      {query && results.length === 0 && (
        <Card>
          <div className="text-center py-8">
            <p className="text-3xl mb-3">🏓</p>
            <p className="font-display text-lg text-navy-dark">No results for "{query}"</p>
            <p className="text-sm text-gray-500 mt-1">Try a player name, city, or court name</p>
          </div>
        </Card>
      )}

      {/* Results grouped by type */}
      {results.length > 0 && sections.map(([type, label]) => {
        const group = results.filter(r => r.type === type);
        if (!group.length) return null;
        return (
          <section key={type}>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">{label}</p>
            <div className="space-y-2">
              {group.map(result => (
                <button
                  key={result.id}
                  onClick={() => navigate(result.href)}
                  className="w-full text-left"
                >
                  <Card className="flex items-center gap-3 hover:border-navy-muted transition-all">
                    <div className="w-9 h-9 rounded-xl bg-violet-muted/10 flex items-center justify-center flex-shrink-0">
                      {type === 'player'
                        ? <Avatar initials={result.title.split(' ').map(n=>n[0]).join('').slice(0,2)} size="sm"/>
                        : icons[type]
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-navy-dark truncate">{result.title}</p>
                      <p className="text-xs text-gray-500 truncate">{result.sub}</p>
                    </div>
                    {result.badge && <Badge label={result.badge} variant="gray"/>}
                  </Card>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

