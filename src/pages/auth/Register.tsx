import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/store/uiStore';
import { registerWithEmail, loginWithGoogle } from '@/services/auth';
import { formatRating } from '@/utils/rating';
import { RATING_START } from '@/utils/rating';

const PASSWORD_RULES = [
  { label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
  { label: 'One uppercase letter',  test: (p: string) => /[A-Z]/.test(p) },
  { label: 'One number',            test: (p: string) => /\d/.test(p) },
];

export default function Register() {
  const navigate = useNavigate();
  const toast    = useToast();

  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [confirm,  setConfirm]  = useState('');
  const [showPw,   setShowPw]   = useState(false);
  const [busy,     setBusy]     = useState(false);
  const [step,     setStep]     = useState<1 | 2>(1);

  const pwChecks = PASSWORD_RULES.map(r => ({ ...r, ok: r.test(password) }));
  const pwStrong = pwChecks.every(r => r.ok);
  const pwMatch  = password === confirm && confirm.length > 0;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!pwStrong || !pwMatch) return;
    setBusy(true);
    try {
      await registerWithEmail(email, password, name);
      toast.success('Account created!', 'Welcome to Pikol Pipol 🏓');
      navigate('/', { replace: true });
    } catch (err) {
      toast.error('Registration failed', err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle() {
    setBusy(true);
    try {
      await loginWithGoogle();
      toast.success('Account created!', 'Welcome to Pikol Pipol 🏓');
      navigate('/', { replace: true });
    } catch (err) {
      toast.error('Google sign up failed', err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-surface-bg flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-6">

        <div className="text-center">
          <p className="text-5xl mb-3">🏓</p>
          <h1 className="font-display text-3xl text-navy-dark">Create Account</h1>
          <p className="text-sm text-gray-500 mt-1">
            You'll start at <strong>{formatRating(RATING_START)}</strong> rating
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-violet-muted/20 shadow-sm p-6 space-y-4">

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Maya Reyes"
                  autoComplete="name"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted"
                />
              </div>
              <Button fullWidth size="lg" disabled={!name.trim() || !email.includes('@')} onClick={() => setStep(2)}>
                Continue →
              </Button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">Password</label>
                  <button type="button" onClick={() => setStep(1)} className="text-xs text-violet hover:underline">← Back</button>
                </div>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted"
                  />
                  <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPw ? <EyeOff size={16}/> : <Eye size={16}/>}
                  </button>
                </div>

                {password.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {pwChecks.map(r => (
                      <div key={r.label} className={'flex items-center gap-1.5 text-xs ' + (r.ok ? 'text-violet' : 'text-gray-400')}>
                        <span>{r.ok ? '✓' : '○'}</span>{r.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wide block mb-1">Confirm Password</label>
                <input
                  type="password"
                  value={confirm}
                  onChange={e => setConfirm(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  className={'w-full border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted ' +
                    (confirm.length > 0 ? (pwMatch ? 'border-violet-muted' : 'border-red-300') : 'border-gray-200')}
                />
                {confirm.length > 0 && !pwMatch && (
                  <p className="text-xs text-red-500 mt-1">Passwords don't match</p>
                )}
              </div>

              <Button type="submit" fullWidth size="lg" isLoading={busy} disabled={!pwStrong || !pwMatch}>
                <UserPlus size={16}/> Create Account
              </Button>
            </form>
          )}

          {step === 1 && (
            <>
              <div className="relative flex items-center gap-3">
                <div className="flex-1 h-px bg-gray-100"/>
                <span className="text-xs text-gray-400">or</span>
                <div className="flex-1 h-px bg-gray-100"/>
              </div>
              <button
                onClick={handleGoogle}
                disabled={busy}
                className="w-full flex items-center justify-center gap-3 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 hover:border-navy-muted hover:bg-violet-muted/10 transition-all disabled:opacity-50"
              >
                <svg width="18" height="18" viewBox="0 0 18 18">
                  <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/>
                  <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/>
                  <path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"/>
                  <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"/>
                </svg>
                Continue with Google
              </button>
            </>
          )}
        </div>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-violet font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
