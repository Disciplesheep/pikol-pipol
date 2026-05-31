import { useState } from 'react';
import { Trophy, Users, DollarSign, CheckCircle } from 'lucide-react';
import { Card, Avatar, Badge } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CURRENT_USER, MOCK_PLAYERS } from '@/data/mockPlayers';
import { useToast } from '@/store/uiStore';
import { useHaptics } from '@/hooks/useHaptics';
import { formatRating } from '@/utils/rating';
import type { Tournament } from '@/types';

interface Props { tournament: Tournament; onClose: () => void; }

export function RegisterModal({ tournament, onClose }: Props) {
  const toast = useToast();
  const { notification } = useHaptics();
  const [partner, setPartner] = useState('');
  const [agreed,  setAgreed]  = useState(false);
  const [busy,    setBusy]    = useState(false);
  const [done,    setDone]    = useState(false);

  const isDoubles   = tournament.matchFormat === 'doubles';
  const spotsLeft   = tournament.maxEntries - tournament.entries.length;
  const canRegister = (!isDoubles || partner) && agreed && spotsLeft > 0;

  async function handleRegister() {
    setBusy(true);
    // TODO: write to Firestore tournament.entries + collect payment
    await new Promise(r => setTimeout(r, 900));
    await notification('success');
    setDone(true);
    setBusy(false);
    toast.success('Registered!', `You're in the ${tournament.name}`);
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end md:items-center justify-center p-4">
      <Card className="w-full max-w-md space-y-4 max-h-[90vh] overflow-y-auto">
        {!done ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-navy-dark">Register</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>

            {/* Tournament info */}
            <div className="bg-violet-muted/10 rounded-2xl p-4 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-display font-semibold text-navy-dark">{tournament.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{tournament.location}</p>
                </div>
                <Trophy size={22} className="text-lime"/>
              </div>
              <div className="flex gap-3 text-xs text-gray-600">
                <span className="flex items-center gap-1"><Users size={11}/>{spotsLeft} spots left</span>
                <span className="flex items-center gap-1"><DollarSign size={11}/>₱{tournament.entryFee} entry</span>
                <span className="flex items-center gap-1"><Trophy size={11}/>₱{tournament.prizePool.toLocaleString()} prize</span>
              </div>
              <Badge label={tournament.matchFormat} variant="blue"/>
            </div>

            {/* Your entry */}
            <div>
              <p className="text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">Your Entry</p>
              <div className="flex items-center gap-3 bg-white border border-violet-muted/20 rounded-xl p-3">
                <Avatar initials={CURRENT_USER.avatar} size="md"/>
                <div>
                  <p className="font-medium text-sm text-navy-dark">{CURRENT_USER.name}</p>
                  <p className="text-xs text-gray-500">{formatRating(CURRENT_USER.rating)} rating</p>
                </div>
                <Badge label="You" variant="green"/>
              </div>
            </div>

            {/* Partner selection (doubles) */}
            {isDoubles && (
              <div>
                <p className="text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">Partner</p>
                <select
                  value={partner}
                  onChange={e => setPartner(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted"
                >
                  <option value="">Select a partner…</option>
                  {MOCK_PLAYERS
                    .filter(p => p.id !== CURRENT_USER.id)
                    .map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({formatRating(p.rating)})
                      </option>
                    ))
                  }
                </select>
              </div>
            )}

            {/* Entry fee notice */}
            <div className="bg-blush-muted/50 border border-blush-light rounded-xl p-3 text-sm text-blush-muted/500">
              <strong>Entry fee: ₱{tournament.entryFee}</strong> — payable at the venue or via GCash on registration day.
            </div>

            {/* Agreement */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={e => setAgreed(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-navy-dark"
              />
              <span className="text-sm text-gray-600">
                I agree to the tournament rules and understand the entry fee is non-refundable.
              </span>
            </label>

            <div className="flex gap-2">
              <Button variant="secondary" fullWidth onClick={onClose}>Cancel</Button>
              <Button fullWidth disabled={!canRegister} isLoading={busy} onClick={handleRegister}>
                Confirm Registration
              </Button>
            </div>
          </>
        ) : (
          /* Success state */
          <div className="text-center py-6 space-y-4">
            <CheckCircle size={48} className="text-violet mx-auto"/>
            <div>
              <h2 className="font-display text-2xl text-navy-dark">You're registered!</h2>
              <p className="text-sm text-gray-500 mt-1">
                See you at the {tournament.name} on {new Date(tournament.startDate).toLocaleDateString('en-PH', { month: 'long', day: 'numeric' })}.
              </p>
            </div>
            <Button fullWidth onClick={onClose}>Done</Button>
          </div>
        )}
      </Card>
    </div>
  );
}
