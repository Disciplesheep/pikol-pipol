import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { resetPassword } from '@/services/auth';
import { useToast } from '@/store/uiStore';

export default function ForgotPassword() {
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [busy,  setBusy]  = useState(false);
  const [sent,  setSent]  = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setBusy(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      toast.error('Could not send reset email', err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-surface-bg flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-6">

        <div className="text-center">
          <p className="text-5xl mb-3">🔑</p>
          <h1 className="font-display text-3xl text-navy-dark">Reset Password</h1>
          <p className="text-sm text-gray-500 mt-1">We'll send a link to your email</p>
        </div>

        <div className="bg-white rounded-2xl border border-violet-muted/20 shadow-sm p-6">
          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted"
                />
              </div>
              <Button type="submit" fullWidth size="lg" isLoading={busy}>
                <Mail size={16}/> Send Reset Link
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-3 py-2">
              <CheckCircle size={40} className="text-violet mx-auto"/>
              <p className="font-display text-lg text-navy-dark">Check your inbox</p>
              <p className="text-sm text-gray-500">
                We sent a password reset link to <strong>{email}</strong>. Check your spam folder if you don't see it.
              </p>
              <Button variant="secondary" fullWidth onClick={() => setSent(false)}>
                Try a different email
              </Button>
            </div>
          )}
        </div>

        <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-violet hover:underline">
          <ArrowLeft size={14}/> Back to sign in
        </Link>
      </div>
    </div>
  );
}
