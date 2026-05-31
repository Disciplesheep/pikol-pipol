import { useState } from 'react';
import { RotateCcw, ChevronUp, Minus } from 'lucide-react';
import { useScorekeeping } from '@/hooks/useScorekeeping';
import { useMatchCompletion } from '@/hooks/useMatchCompletion';
import { Card, Badge } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MatchResultCard } from '@/components/scorekeeping/MatchResultCard';
import { analytics } from '@/services/analytics';
import { MOCK_MATCHES } from '@/data/mockMatches';
import type { TeamIndex } from '@/types';

type WinTo = 11 | 15 | 21;

export default function Scoreboard() {
  const [team1,   setTeam1]   = useState('Team 1');
  const [team2,   setTeam2]   = useState('Team 2');
  const [winTo,   setWinTo]   = useState<WinTo>(11);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { state, awardPoint, undoPoint, resetMatch, announceScore } =
    useScorekeeping({ matchId: 'live', winTo });

  const { submit, submitting, result, reset: resetCompletion } = useMatchCompletion();

  function handleReset() {
    resetMatch();
    resetCompletion();
    setStarted(false);
    setSubmitted(false);
  }

  async function handleSave() {
    // Use a mock match for demo; in production pass the real match object
    const mockMatch = MOCK_MATCHES[0];
    await submit(mockMatch, state.scores[0], state.scores[1]);
    setSubmitted(true);
  }

  if (!started) {
    return (
      <div className="space-y-6">
        <h1 className="font-display text-3xl text-navy-dark">Live Scorekeeping</h1>
        <Card>
          <h2 className="font-display text-lg text-navy-dark mb-4">Match Setup</h2>
          <div className="space-y-4">
            {[['Team 1 / Player 1', team1, setTeam1], ['Team 2 / Player 2', team2, setTeam2]].map(([label, val, setter]) => (
              <div key={label as string}>
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">{label as string}</label>
                <input type="text" value={val as string} onChange={e => (setter as (v:string)=>void)(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted"/>
              </div>
            ))}
            <div>
              <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-2">Play To</label>
              <div className="flex gap-2">
                {([11, 15, 21] as WinTo[]).map(n => (
                  <button key={n} onClick={() => setWinTo(n)}
                    className={'flex-1 py-2 rounded-xl text-sm font-medium border transition-all ' +
                      (winTo===n ? 'bg-navy-dark text-white border-navy-dark' : 'border-gray-200 text-gray-600 hover:border-navy-muted')}>
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <Button fullWidth size="lg" onClick={() => { analytics.matchStarted('singles'); setStarted(true); }}>Start Match</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-navy-dark">Live Score</h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={undoPoint} disabled={state.gameOver} aria-label="Undo last point">
            <RotateCcw size={15}/> Undo
          </Button>
          <Button variant="ghost" size="sm" onClick={handleReset} aria-label="Reset match">Reset</Button>
        </div>
      </div>

      {/* Score announcement */}
      {!state.gameOver && (
        <Card className="bg-navy-dark border-violet text-center">
          <p className="text-xs text-navy-muted uppercase tracking-widest mb-1">Score Announcement</p>
          <p className="font-display text-4xl text-white">{announceScore()}</p>
          <p className="text-xs text-navy-muted mt-1">serving – receiving – server #</p>
        </Card>
      )}

      {/* Match result card */}
      {state.gameOver && (
        <MatchResultCard
          team1Name={team1}
          team2Name={team2}
          score1={state.scores[0]}
          score2={state.scores[1]}
          result={result}
          submitting={submitting}
          submitted={submitted}
          onSubmit={handleSave}
          onPlayAgain={handleReset}
        />
      )}

      {/* Score panels */}
      {!state.gameOver && (
        <div className="grid grid-cols-2 gap-3">
          {([0, 1] as TeamIndex[]).map(team => (
            <Card key={team} className={'text-center transition-all ' + (state.serving===team ? 'ring-2 ring-lime border-blush-light' : '')}>
              <div className="flex items-center justify-center gap-2 mb-1">
                {state.serving===team && <span className="w-2 h-2 rounded-full bg-lime animate-pulse"/>}
                <p className="font-semibold text-sm text-gray-600 truncate">{team===0 ? team1 : team2}</p>
              </div>
              <p className="font-display text-7xl font-bold text-navy-dark leading-none my-2">{state.scores[team]}</p>
              {state.serving===team && <Badge label={'Server ' + state.serverNumber} variant="amber" dot/>}
              <div className="flex gap-2 mt-4">
                <button onClick={() => awardPoint(team)}
                  className="flex-1 bg-navy-dark hover:bg-violet text-white rounded-xl py-3 flex items-center justify-center transition-all active:scale-95"
                  aria-label={`Award point to ${team===0 ? team1 : team2}`}>
                  <ChevronUp size={28}/>
                </button>
                <button onClick={undoPoint}
                  className="px-3 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-xl py-3 flex items-center justify-center transition-all active:scale-95">
                  <Minus size={18}/>
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Point history */}
      {!state.gameOver && state.pointHistory.length > 0 && (
        <Card>
          <h3 className="font-display text-base text-navy-dark mb-3">Point History</h3>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {[...state.pointHistory].reverse().map((ev, i) => (
              <div key={i} className="flex items-center justify-between text-xs text-gray-600">
                <span>Point to <strong>{ev.team===0 ? team1 : team2}</strong></span>
                <span className="font-mono text-navy-dark">{ev.scores[0]} – {ev.scores[1]}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}



