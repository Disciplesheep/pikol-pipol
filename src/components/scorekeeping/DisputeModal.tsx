/**
 * DisputeModal — lets a player flag a score disagreement after a match.
 * Writes a dispute record to Firestore for admin/organizer review.
 */
import { useState } from 'react';
import { Flag, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/store/uiStore';
import type { Match } from '@/types';

const DISPUTE_REASONS = [
  'Score recorded incorrectly',
  'Wrong player listed',
  'Match was not played',
  'Technical issue during match',
  'Other',
] as const;

interface Props { match: Match; onClose: () => void; }

export function DisputeModal({ match, onClose }: Props) {
  const toast    = useToast();
  const [reason,  setReason]  = useState('');
  const [details, setDetails] = useState('');
  const [busy,    setBusy]    = useState(false);
  const [done,    setDone]    = useState(false);

  async function handleSubmit() {
    if (!reason) return;
    setBusy(true);

    try {
      // TODO: write to Firestore disputes/{matchId}
      // await addDoc(collection(db, 'disputes'), {
      //   matchId: match.id, reason, details,
      //   reportedBy: auth.currentUser!.uid,
      //   status: 'pending',
      //   createdAt: serverTimestamp(),
      // });
      await new Promise(r => setTimeout(r, 600)); // mock delay
      setDone(true);
      toast.info('Dispute submitted', 'An organizer will review within 24 hours');
    } catch {
      toast.error('Could not submit dispute', 'Try again or contact an organizer');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dispute-title"
      className="fixed inset-0 bg-black/40 z-50 flex items-end md:items-center justify-center p-4"
    >
      <Card className="w-full max-w-md space-y-4">
        {!done ? (
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flag size={18} className="text-red-500"/>
                <h2 id="dispute-title" className="font-display text-xl text-navy-dark">Dispute Score</h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close dispute form"
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ✕
              </button>
            </div>

            {/* Match summary */}
            <div className="bg-gray-50 rounded-xl p-3 text-sm">
              <p className="font-medium text-navy-dark">
                {match.team1.players.map(p => p.name.split(' ')[0]).join(' & ')}
                {' '}vs{' '}
                {match.team2.players.map(p => p.name.split(' ')[0]).join(' & ')}
              </p>
              <p className="text-gray-500 mt-0.5">
                Recorded: {match.team1.score} – {match.team2.score} · {match.courtName}
              </p>
            </div>

            {/* Reason */}
            <div>
              <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-2">
                Reason <span className="text-red-400">*</span>
              </label>
              <div className="space-y-2">
                {DISPUTE_REASONS.map(r => (
                  <label key={r} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="dispute-reason"
                      value={r}
                      checked={reason === r}
                      onChange={() => setReason(r)}
                      className="accent-navy-dark"
                    />
                    <span className="text-sm text-navy-dark">{r}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">
                Additional details
              </label>
              <textarea
                value={details}
                onChange={e => setDetails(e.target.value)}
                placeholder="Describe what happened…"
                rows={3}
                maxLength={500}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted resize-none"
              />
              <p className="text-xs text-gray-400 text-right mt-0.5">{details.length}/500</p>
            </div>

            <div className="flex gap-2">
              <Button variant="secondary" fullWidth onClick={onClose}>Cancel</Button>
              <Button
                variant="danger"
                fullWidth
                disabled={!reason}
                isLoading={busy}
                onClick={handleSubmit}
              >
                <Flag size={14}/> Submit Dispute
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-6 space-y-3">
            <CheckCircle size={44} className="text-violet mx-auto"/>
            <h2 className="font-display text-xl text-navy-dark">Dispute submitted</h2>
            <p className="text-sm text-gray-500">
              An organizer will review your dispute within 24 hours. You'll receive a notification when it's resolved.
            </p>
            <Button fullWidth onClick={onClose}>Done</Button>
          </div>
        )}
      </Card>
    </div>
  );
}
