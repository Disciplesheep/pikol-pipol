import { useState } from 'react';
import { Trophy, Users, Calendar } from 'lucide-react';
import { Card, Badge, Avatar } from '../components/ui/Card';
import { MOCK_TOURNAMENTS } from '../data/mockTournaments';
import { getRoundMatches, totalRounds, roundName } from '../utils/bracket';
import { formatDateOnly } from '../utils/date';
import type { Tournament, BracketMatch } from '../types';

const SC = { upcoming:'blue', active:'green', completed:'gray' } as const;

function BracketMatchCard({ match }: { match: BracketMatch }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden min-w-[190px] shadow-sm">
      {[match.entry1, match.entry2].map((entry, i) => {
        const isWinner = i===0 ? match.winnerId===match.entry1?.id : match.winnerId===match.entry2?.id;
        const score = i===0 ? match.score1 : match.score2;
        return (
          <div key={i} className={'flex items-center gap-2 px-3 py-2 ' + (i===0 ? 'border-b border-gray-100 ' : '') + (isWinner ? 'bg-violet-muted/10' : '')}>
            {entry ? (
              <>
                <Avatar initials={entry.players[0].avatar} size="sm"/>
                <div className="flex-1 min-w-0">
                  <p className={'text-xs font-medium truncate ' + (isWinner ? 'text-navy-dark' : 'text-gray-600')}>{entry.players.map(p=>p.name.split(' ')[0]).join(' & ')}</p>
                  <p className="text-[10px] text-gray-400">#{entry.seed}</p>
                </div>
                {score!==undefined && <span className={'text-sm font-bold flex-shrink-0 ' + (isWinner ? 'text-navy-dark' : 'text-gray-400')}>{score}</span>}
                {isWinner && <span className="text-lime text-xs">✓</span>}
              </>
            ) : <p className="text-xs text-gray-400 italic">TBD</p>}
          </div>
        );
      })}
      <div className="px-3 py-1 bg-gray-50"><Badge label={match.status} variant={match.status==='completed' ? 'gray' : 'amber'}/></div>
    </div>
  );
}

function Bracket({ tournament }: { tournament: Tournament }) {
  if (!tournament.bracket.length) return <p className="text-sm text-gray-500 text-center py-8">Bracket generated when tournament starts.</p>;
  const rounds = totalRounds(tournament.entries.length);
  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-6 min-w-max">
        {Array.from({ length: rounds }, (_, r) => r+1).map(round => (
          <div key={round} className="flex flex-col gap-4">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide text-center">{roundName(round, rounds)}</p>
            <div className="flex flex-col gap-8 justify-around flex-1">
              {getRoundMatches(tournament.bracket, round).map(m => <BracketMatchCard key={m.id} match={m}/>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Tournaments() {
  const [selected, setSelected] = useState<Tournament|null>(MOCK_TOURNAMENTS.find(t=>t.status==='active')??null);
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl text-navy-dark">Tournaments</h1>
      <div className="space-y-3">
        {MOCK_TOURNAMENTS.map(t => (
          <Card key={t.id} onClick={() => setSelected(t===selected ? null : t)} className="cursor-pointer hover:border-navy-muted transition-all">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Badge label={t.status} variant={SC[t.status]} dot/>
                  <Badge label={t.format.replace('_',' ')} variant="gray"/>
                </div>
                <h3 className="font-display text-lg text-navy-dark">{t.name}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Calendar size={11}/>{formatDateOnly(t.startDate)}</span>
                  <span className="flex items-center gap-1"><Users size={11}/>{t.entries.length}/{t.maxEntries}</span>
                  <span>₱{t.prizePool.toLocaleString()} prize</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">{t.location}</p>
              </div>
              <Trophy size={28} className={t.status==='active' ? 'text-lime' : 'text-gray-300'}/>
            </div>
          </Card>
        ))}
      </div>
      {selected && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl text-navy-dark">{selected.name}</h2>
            <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">✕</button>
          </div>
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Entries</p>
            <div className="flex flex-wrap gap-2">
              {selected.entries.map(entry => (
                <div key={entry.id} className="flex items-center gap-2 bg-violet-muted/10 rounded-xl px-3 py-1.5">
                  <span className="text-xs text-violet-muted font-mono">#{entry.seed}</span>
                  <div className="flex gap-1">{entry.players.map(p => <Avatar key={p.id} initials={p.avatar} size="sm"/>)}</div>
                  <span className="text-xs text-navy-dark">{entry.players.map(p=>p.name.split(' ')[0]).join(' & ')}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Bracket</p>
            <Bracket tournament={selected}/>
          </div>
        </Card>
      )}
    </div>
  );
}
