import { Radio } from 'lucide-react';
import { LiveMatchBanner } from '@/components/scorekeeping/LiveMatchBanner';
import { MOCK_MATCHES } from '@/data/mockMatches';
import { Card } from '@/components/ui/Card';

export default function LiveMatches() {
  const live      = MOCK_MATCHES.filter(m => m.status === 'live');
  const scheduled = MOCK_MATCHES.filter(m => m.status === 'scheduled');

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Radio size={20} className="text-lime animate-pulse"/>
        <h1 className="font-display text-3xl text-navy-dark">Live Now</h1>
      </div>

      {live.length === 0 ? (
        <Card>
          <div className="text-center py-10">
            <p className="text-4xl mb-3">🏓</p>
            <p className="font-display text-lg text-navy-dark">No live matches right now</p>
            <p className="text-sm text-gray-500 mt-1">Check back soon — games update in real time</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {live.map(m => <LiveMatchBanner key={m.id} matchId={m.id}/>)}
        </div>
      )}

      {scheduled.length > 0 && (
        <section>
          <h2 className="font-display text-xl text-navy-dark mb-3">Starting Soon</h2>
          <div className="space-y-3">
            {scheduled.slice(0, 4).map(m => (
              <Card key={m.id} className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-sm text-navy-dark">
                    {m.team1.players.map(p => p.name.split(' ')[0]).join(' & ')}
                    {' vs '}
                    {m.team2.players.map(p => p.name.split(' ')[0]).join(' & ')}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{m.courtName}</p>
                </div>
                <span className="text-xs text-violet font-medium flex-shrink-0">Scheduled</span>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
