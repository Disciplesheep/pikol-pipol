import { useState } from 'react';
import { Clock, MapPin, Users, Plus } from 'lucide-react';
import { Card, Badge, Avatar } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MOCK_MATCHES } from '../data/mockMatches';
import { MOCK_COURTS } from '../data/mockCourts';
import { MOCK_PLAYERS } from '../data/mockPlayers';
import { format } from '../utils/date';
import type { Match, MatchStatus } from '../types';

const SV: Record<MatchStatus,'green'|'amber'|'gray'|'red'> = { scheduled:'amber', live:'green', completed:'gray', cancelled:'red' };

function MatchCard({ match }: { match: Match }) {
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <Badge label={match.status} variant={SV[match.status]} dot/>
        <Badge label={match.format} variant="blue"/>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            {match.team1.players.map(p => <Avatar key={p.id} initials={p.avatar} size="sm"/>)}
            <span className="font-semibold text-sm text-navy-dark">{match.team1.players.map(p=>p.name.split(' ')[0]).join(' & ')}</span>
          </div>
        </div>
        <div className="font-display text-lg font-bold text-navy-dark px-2">
          {match.status==='completed' ? match.team1.score + ' – ' + match.team2.score : 'vs'}
        </div>
        <div className="flex-1 text-right">
          <div className="flex items-center justify-end gap-2">
            <span className="font-semibold text-sm text-navy-dark">{match.team2.players.map(p=>p.name.split(' ')[0]).join(' & ')}</span>
            {match.team2.players.map(p => <Avatar key={p.id} initials={p.avatar} size="sm"/>)}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 text-xs text-gray-500 border-t border-gray-100 pt-3">
        <span className="flex items-center gap-1"><Clock size={12}/>{format(match.scheduledAt)}</span>
        <span className="flex items-center gap-1"><MapPin size={12}/>{match.courtName}</span>
      </div>
      {match.notes && <p className="text-xs text-gray-400 italic">{match.notes}</p>}
    </Card>
  );
}

function NewMatchModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ format:'singles' as 'singles'|'doubles', courtId:'', date:'', time:'', player1:'', player2:'' });
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end md:items-center justify-center p-4">
      <Card className="w-full max-w-md space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-navy-dark">New Match</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>
        {step===1 && (
          <>
            <div>
              <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-2">Format</label>
              <div className="grid grid-cols-2 gap-2">
                {(['singles','doubles'] as const).map(f => (
                  <button key={f} onClick={() => setForm({...form,format:f})}
                    className={'py-2 rounded-xl text-sm font-medium capitalize border transition-all ' + (form.format===f ? 'bg-navy-dark text-white border-navy-dark' : 'border-gray-200 text-gray-600')}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-2">Court</label>
              <select value={form.courtId} onChange={e => setForm({...form,courtId:e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted">
                <option value="">Select a court…</option>
                {MOCK_COURTS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">Date</label>
                <input type="date" value={form.date} onChange={e => setForm({...form,date:e.target.value})} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted"/>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">Time</label>
                <input type="time" value={form.time} onChange={e => setForm({...form,time:e.target.value})} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted"/>
              </div>
            </div>
            <Button fullWidth onClick={() => setStep(2)}>Next: Add Players →</Button>
          </>
        )}
        {step===2 && (
          <>
            {['player1','player2'].map((key,i) => (
              <div key={key}>
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-2">{form.format==='doubles' ? 'Team '+(i+1) : 'Player '+(i+1)}</label>
                <select value={form[key as 'player1'|'player2']} onChange={e => setForm({...form,[key]:e.target.value})}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted">
                  <option value="">Select player…</option>
                  {MOCK_PLAYERS.map(p => <option key={p.id} value={p.id}>{p.name} ({p.rating.toFixed(1)})</option>)}
                </select>
              </div>
            ))}
            <div className="flex gap-2">
              <Button variant="secondary" fullWidth onClick={() => setStep(1)}>← Back</Button>
              <Button fullWidth onClick={() => { alert('Match scheduled!'); onClose(); }}>Schedule Match</Button>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}

export default function Schedule() {
  const [tab, setTab] = useState<'upcoming'|'completed'>('upcoming');
  const [showModal, setModal] = useState(false);
  const shown = MOCK_MATCHES.filter(m => tab==='upcoming' ? ['scheduled','live'].includes(m.status) : m.status==='completed');
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-navy-dark">Schedule</h1>
        <Button size="sm" onClick={() => setModal(true)}><Plus size={15}/> New Match</Button>
      </div>
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
        {(['upcoming','completed'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={'flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all ' + (tab===t ? 'bg-white text-navy-dark shadow-sm' : 'text-gray-500 hover:text-gray-700')}>
            {t}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 text-xs text-gray-500"><Users size={12}/>{shown.length} matches</div>
      <div className="space-y-3">
        {shown.length===0 ? <Card><p className="text-center text-sm text-gray-500 py-6">No {tab} matches.</p></Card>
          : shown.map(m => <MatchCard key={m.id} match={m}/>)}
      </div>
      {showModal && <NewMatchModal onClose={() => setModal(false)}/>}
    </div>
  );
}

