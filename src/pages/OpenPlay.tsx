import { useState } from 'react';
import { Clock, MapPin, Users, Plus, CheckCircle } from 'lucide-react';
import { Card, Badge, Avatar } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MOCK_COURTS } from '../data/mockCourts';
import { MOCK_PLAYERS, CURRENT_USER } from '../data/mockPlayers';

interface OpenPlaySession {
  id: string;
  courtId: string;
  courtName: string;
  host: typeof MOCK_PLAYERS[0];
  startTime: string;
  endTime: string;
  currentPlayers: typeof MOCK_PLAYERS;
  maxPlayers: number;
  skillLevel: string;
  notes?: string;
  joined: boolean;
}

const MOCK_SESSIONS: OpenPlaySession[] = [
  {
    id: 's1', courtId: 'c1', courtName: 'Acacia Pickleball Complex',
    host: MOCK_PLAYERS[2], startTime: '07:00 AM', endTime: '09:00 AM',
    currentPlayers: [MOCK_PLAYERS[2], MOCK_PLAYERS[4], MOCK_PLAYERS[6]],
    maxPlayers: 8, skillLevel: 'Advanced+', joined: false,
    notes: 'Bring your A-game. Competitive rally, kitchen play emphasis.',
  },
  {
    id: 's2', courtId: 'c2', courtName: 'BGC Pickleball Hub',
    host: MOCK_PLAYERS[1], startTime: '06:00 PM', endTime: '08:00 PM',
    currentPlayers: [MOCK_PLAYERS[1], MOCK_PLAYERS[5]],
    maxPlayers: 6, skillLevel: 'All levels', joined: true,
  },
  {
    id: 's3', courtId: 'c6', courtName: 'Makati Paddle Club',
    host: MOCK_PLAYERS[7], startTime: '05:30 AM', endTime: '07:30 AM',
    currentPlayers: [MOCK_PLAYERS[7], MOCK_PLAYERS[0], MOCK_PLAYERS[3], MOCK_PLAYERS[6]],
    maxPlayers: 8, skillLevel: 'Intermediate–Advanced', joined: false,
    notes: 'Morning grind. Come early, courts open at 5:15.',
  },
];

function SessionCard({ session: init }: { session: OpenPlaySession }) {
  const [session, setSession] = useState(init);
  const spotsLeft = session.maxPlayers - session.currentPlayers.length;
  const isFull = spotsLeft === 0;

  function toggleJoin() {
    setSession(prev => ({
      ...prev,
      joined: !prev.joined,
      currentPlayers: prev.joined
        ? prev.currentPlayers.filter(p => p.id !== CURRENT_USER.id)
        : [...prev.currentPlayers, CURRENT_USER],
    }));
  }

  return (
    <Card className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-display font-semibold text-lg text-navy-dark">{session.courtName}</p>
          <div className="flex items-center gap-3 mt-1 text-xs text-gray-500 flex-wrap">
            <span className="flex items-center gap-1"><Clock size={12}/>{session.startTime} – {session.endTime}</span>
            <span className="flex items-center gap-1"><MapPin size={12}/>{MOCK_COURTS.find(c=>c.id===session.courtId)?.city}</span>
          </div>
        </div>
        <Badge
          label={isFull ? 'Full' : spotsLeft + ' spots left'}
          variant={isFull ? 'red' : spotsLeft <= 2 ? 'amber' : 'green'}
          dot
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <Badge label={session.skillLevel} variant="blue"/>
        <span className="text-xs text-gray-400">hosted by</span>
        <div className="flex items-center gap-1">
          <Avatar initials={session.host.avatar} size="sm"/>
          <span className="text-xs font-medium text-navy-dark">{session.host.name.split(' ')[0]}</span>
        </div>
      </div>

      {session.notes && (
        <p className="text-sm text-gray-600 bg-violet-muted/10 rounded-xl px-3 py-2 italic">{session.notes}</p>
      )}

      <div>
        <div className="flex items-center gap-2 mb-2">
          <Users size={13} className="text-gray-500"/>
          <span className="text-xs text-gray-500">{session.currentPlayers.length}/{session.maxPlayers} players</span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {session.currentPlayers.map(p => (
            <div key={p.id} className="flex items-center gap-1 bg-gray-50 rounded-full px-2 py-1">
              <Avatar initials={p.avatar} size="sm"/>
              <span className="text-xs text-gray-700">{p.name.split(' ')[0]}</span>
            </div>
          ))}
          {Array.from({ length: spotsLeft }).map((_, i) => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-dashed border-gray-200 flex items-center justify-center">
              <Plus size={12} className="text-gray-300"/>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 border-t border-gray-100 pt-3">
        <Button
          variant={session.joined ? 'secondary' : 'primary'}
          size="sm"
          fullWidth
          disabled={isFull && !session.joined}
          onClick={toggleJoin}
        >
          {session.joined ? (
            <><CheckCircle size={15}/> Joined</>
          ) : isFull ? 'Session Full' : 'Join Session'}
        </Button>
      </div>
    </Card>
  );
}

function NewSessionModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ courtId: '', date: '', startTime: '', endTime: '', maxPlayers: '8', skillLevel: 'All levels', notes: '' });
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end md:items-center justify-center p-4">
      <Card className="w-full max-w-md space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-navy-dark">Host Open Play</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-2">Court</label>
          <select value={form.courtId} onChange={e=>setForm({...form,courtId:e.target.value})}
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted">
            <option value="">Select court…</option>
            {MOCK_COURTS.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">Start</label>
            <input type="time" value={form.startTime} onChange={e=>setForm({...form,startTime:e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted"/>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">End</label>
            <input type="time" value={form.endTime} onChange={e=>setForm({...form,endTime:e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted"/>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">Max Players</label>
            <select value={form.maxPlayers} onChange={e=>setForm({...form,maxPlayers:e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted">
              {[4,6,8,10,12].map(n=><option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">Skill Level</label>
            <select value={form.skillLevel} onChange={e=>setForm({...form,skillLevel:e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted">
              {['All levels','Beginner','Intermediate','Advanced','Pro'].map(l=><option key={l}>{l}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">Notes (optional)</label>
          <textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} rows={2}
            placeholder="Any details players should know…"
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted resize-none"/>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" fullWidth onClick={onClose}>Cancel</Button>
          <Button fullWidth onClick={()=>{alert('Open play session created!');onClose();}}>Create Session</Button>
        </div>
      </Card>
    </div>
  );
}

export default function OpenPlay() {
  const [showNew, setShowNew] = useState(false);
  const totalJoined = MOCK_SESSIONS.filter(s => s.joined).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-navy-dark">Open Play</h1>
          <p className="text-sm text-gray-500 mt-0.5">Today · {MOCK_SESSIONS.length} sessions</p>
        </div>
        <Button size="sm" onClick={() => setShowNew(true)}><Plus size={15}/> Host</Button>
      </div>

      {totalJoined > 0 && (
        <Card className="bg-navy-dark border-violet flex items-center gap-3">
          <CheckCircle size={20} className="text-lime flex-shrink-0"/>
          <p className="text-sm text-white">You're joined in <strong>{totalJoined}</strong> session{totalJoined > 1 ? 's' : ''} today</p>
        </Card>
      )}

      <div className="space-y-4">
        {MOCK_SESSIONS.map(s => <SessionCard key={s.id} session={s}/>)}
      </div>

      {showNew && <NewSessionModal onClose={() => setShowNew(false)}/>}
    </div>
  );
}
