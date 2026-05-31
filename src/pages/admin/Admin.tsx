/**
 * Admin Panel — court and tournament management.
 * Protected by isAdmin check (role stored in Firestore player document).
 * Route: /admin (guarded by AdminRoute)
 */
import { useState } from 'react';
import { Plus, Edit2, Trash2, MapPin, Trophy, Shield } from 'lucide-react';
import { Card, Badge } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MOCK_COURTS } from '@/data/mockCourts';
import { MOCK_TOURNAMENTS } from '@/data/mockTournaments';
import { useToast } from '@/store/uiStore';
import type { Court, Tournament } from '@/types';

type AdminTab = 'courts' | 'tournaments';

export default function Admin() {
  const [tab, setTab] = useState<AdminTab>('courts');
  const toast = useToast();

  function handleDelete(name: string) {
    toast.info(`Deleted "${name}"`, 'In production: Firestore delete + Storage cleanup');
  }

  function handleEdit(name: string) {
    toast.info(`Editing "${name}"`, 'In production: open edit modal → updateDoc');
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Shield size={22} className="text-navy-dark"/>
        <h1 className="font-display text-3xl text-navy-dark">Admin Panel</h1>
        <Badge label="Admin only" variant="red"/>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
        {(['courts', 'tournaments'] as AdminTab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
              tab === t ? 'bg-white text-navy-dark shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Courts tab */}
      {tab === 'courts' && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">{MOCK_COURTS.length} courts</p>
            <Button size="sm" onClick={() => toast.info('Add court', 'In production: open CourtForm modal → addDoc')}>
              <Plus size={14}/> Add Court
            </Button>
          </div>

          {MOCK_COURTS.map((court: Court) => (
            <Card key={court.id} className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-violet-muted/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={16} className="text-violet"/>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-navy-dark truncate">{court.name}</p>
                <p className="text-xs text-gray-500 truncate">{court.address} · {court.city}</p>
                <div className="flex gap-1.5 mt-1.5 flex-wrap">
                  <Badge label={court.type} variant={court.type === 'Indoor' ? 'blue' : 'green'}/>
                  <Badge label={court.surface} variant="gray"/>
                  <Badge label={court.fee} variant={court.fee === 'Free' ? 'green' : 'amber'}/>
                  <Badge label={`${court.courts} courts`} variant="gray"/>
                </div>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <button
                  onClick={() => handleEdit(court.name)}
                  aria-label={`Edit ${court.name}`}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-violet hover:bg-violet-muted/10 transition-all"
                >
                  <Edit2 size={14}/>
                </button>
                <button
                  onClick={() => handleDelete(court.name)}
                  aria-label={`Delete ${court.name}`}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
                >
                  <Trash2 size={14}/>
                </button>
              </div>
            </Card>
          ))}
        </section>
      )}

      {/* Tournaments tab */}
      {tab === 'tournaments' && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">{MOCK_TOURNAMENTS.length} tournaments</p>
            <Button size="sm" onClick={() => toast.info('Add tournament', 'In production: open TournamentForm modal → addDoc')}>
              <Plus size={14}/> Add Tournament
            </Button>
          </div>

          {MOCK_TOURNAMENTS.map((t: Tournament) => (
            <Card key={t.id} className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-violet-muted/10 flex items-center justify-center flex-shrink-0">
                <Trophy size={16} className="text-violet"/>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-navy-dark truncate">{t.name}</p>
                <p className="text-xs text-gray-500 truncate">{t.location}</p>
                <div className="flex gap-1.5 mt-1.5 flex-wrap">
                  <Badge label={t.status} variant={t.status === 'active' ? 'green' : t.status === 'upcoming' ? 'amber' : 'gray'} dot/>
                  <Badge label={t.matchFormat} variant="blue"/>
                  <Badge label={`${t.entries.length}/${t.maxEntries}`} variant="gray"/>
                </div>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <button
                  onClick={() => handleEdit(t.name)}
                  aria-label={`Edit ${t.name}`}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-violet hover:bg-violet-muted/10 transition-all"
                >
                  <Edit2 size={14}/>
                </button>
                <button
                  onClick={() => handleDelete(t.name)}
                  aria-label={`Delete ${t.name}`}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
                >
                  <Trash2 size={14}/>
                </button>
              </div>
            </Card>
          ))}
        </section>
      )}

      {/* Firestore rules reminder */}
      <Card className="bg-gray-50 border-gray-200">
        <p className="text-xs text-gray-500 font-mono leading-relaxed">
          <strong className="text-gray-700">firestore.rules:</strong> Courts/tournaments are
          write-protected to admins only. Set <code>role: "admin"</code> on a player document
          via Firebase Console or Admin SDK to grant access.
        </p>
      </Card>
    </div>
  );
}
