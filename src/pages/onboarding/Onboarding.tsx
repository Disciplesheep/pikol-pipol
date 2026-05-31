/**
 * Onboarding — shown once after first registration.
 * 4 steps: Welcome → Skill level → Location → Find courts
 * Completion sets onboardingComplete = true in localStorage + Firestore.
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Target, ChevronRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useHaptics } from '@/hooks/useHaptics';
import { analytics } from '@/services/analytics';
import { RATING_START } from '@/utils/rating';

type Step = 0 | 1 | 2 | 3;

const SKILL_OPTIONS = [
  { level: 'Beginner',     rating: '2.0–2.9', desc: 'Just starting out — learning the rules and basic shots', emoji: '🌱' },
  { level: 'Intermediate', rating: '3.0–3.9', desc: 'Comfortable with rallies, working on consistency',        emoji: '🎯' },
  { level: 'Advanced',     rating: '4.0–5.4', desc: 'Strong kitchen game, strategic play',                     emoji: '🔥' },
  { level: 'Pro',          rating: '5.5–8.0', desc: 'Tournament-level competitor',                             emoji: '🏆' },
] as const;

const PH_CITIES = [
  'Manila', 'Quezon City', 'Makati', 'Taguig', 'Pasig',
  'Mandaluyong', 'Marikina', 'Parañaque', 'Las Piñas',
  'Muntinlupa', 'Cebu City', 'Davao City', 'Iloilo City',
  'Bacolod', 'Cagayan de Oro',
];

export default function Onboarding() {
  const navigate  = useNavigate();
  const { impact, notification } = useHaptics();
  const [, setOnboarded] = useLocalStorage('onboarding_complete', false);

  const [step,      setStep]      = useState<Step>(0);
  const [skill,     setSkill]     = useState('');
  const [city,      setCity]      = useState('');
  const [cityInput, setCityInput] = useState('');

  const progress = ((step) / 3) * 100;

  async function advance() {
    await impact('light');
    if (step < 3) { setStep(s => (s + 1) as Step); return; }
    await complete();
  }

  async function complete() {
    await notification('success');
    analytics.onboardingCompleted(skill, city);
    setOnboarded(true);
    // TODO: update Firestore player document with skill + city
    navigate('/', { replace: true });
  }

  const canAdvance = step === 0
    ? true
    : step === 1 ? !!skill
    : step === 2 ? !!city
    : true;

  return (
    <div className="min-h-screen bg-surface-bg flex flex-col">
      {/* Progress bar */}
      <div className="h-1 bg-gray-100">
        <div
          className="h-full bg-navy-dark transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col max-w-sm mx-auto w-full px-6 py-10">

        {/* ── Step 0: Welcome ─────────────────────────────────────── */}
        {step === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
            <div className="text-7xl">🏓</div>
            <div>
              <h1 className="font-display text-4xl text-navy-dark">Welcome to<br/>Pikol Pipol 🏓</h1>
              <p className="text-gray-500 mt-3 leading-relaxed">
                The all-in-one pickleball app for players, clubs, and organizers across the Philippines.
              </p>
            </div>
            <div className="w-full space-y-3 text-left">
              {[
                { icon:'🎯', text:'Track live scores with proper side-out rules' },
                { icon:'📊', text:'Build your internal rating from every match' },
                { icon:'🗺️', text:'Find courts near you in seconds' },
                { icon:'🏆', text:'Join and run tournaments with brackets' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3 bg-white rounded-xl p-3 border border-violet-muted/20">
                  <span className="text-xl">{icon}</span>
                  <span className="text-sm text-navy-dark">{text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Step 1: Skill level ─────────────────────────────────── */}
        {step === 1 && (
          <div className="flex-1 space-y-6">
            <div>
              <h2 className="font-display text-3xl text-navy-dark">What's your level?</h2>
              <p className="text-sm text-gray-500 mt-1">
                You'll start at <strong>{RATING_START}</strong> regardless — this just helps us find good matches for you.
              </p>
            </div>
            <div className="space-y-3">
              {SKILL_OPTIONS.map(opt => (
                <button
                  key={opt.level}
                  onClick={() => { setSkill(opt.level); impact('light'); }}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                    skill === opt.level
                      ? 'border-navy-dark bg-violet-muted/10'
                      : 'border-gray-200 bg-white hover:border-navy-muted'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{opt.emoji}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-navy-dark">{opt.level}</p>
                        <span className="text-xs text-gray-400 font-mono">{opt.rating}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{opt.desc}</p>
                    </div>
                    {skill === opt.level && <CheckCircle size={18} className="text-navy-dark flex-shrink-0"/>}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Step 2: City ────────────────────────────────────────── */}
        {step === 2 && (
          <div className="flex-1 space-y-6">
            <div>
              <h2 className="font-display text-3xl text-navy-dark">Where do you play?</h2>
              <p className="text-sm text-gray-500 mt-1">We'll show courts and players near you.</p>
            </div>

            <div>
              <div className="relative mb-3">
                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                <input
                  type="text"
                  value={cityInput}
                  onChange={e => setCityInput(e.target.value)}
                  placeholder="Search your city…"
                  className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-muted"
                />
              </div>
              <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                {PH_CITIES
                  .filter(c => c.toLowerCase().includes(cityInput.toLowerCase()))
                  .map(c => (
                    <button
                      key={c}
                      onClick={() => { setCity(c); impact('light'); }}
                      className={`py-2.5 px-3 rounded-xl text-sm font-medium border transition-all text-left ${
                        city === c
                          ? 'border-navy-dark bg-violet-muted/10 text-navy-dark'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-navy-muted'
                      }`}
                    >
                      {c} {city === c && '✓'}
                    </button>
                  ))
                }
              </div>
            </div>
          </div>
        )}

        {/* ── Step 3: All set ─────────────────────────────────────── */}
        {step === 3 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-24 h-24 rounded-full bg-navy-dark flex items-center justify-center">
              <Target size={40} className="text-white"/>
            </div>
            <div>
              <h2 className="font-display text-3xl text-navy-dark">You're all set!</h2>
              <p className="text-gray-500 mt-2 leading-relaxed">
                {skill} player in <strong>{city}</strong>.
                Your starting rating is <strong>{RATING_START}</strong> — play matches to build it up.
              </p>
            </div>
            <div className="w-full space-y-2 text-left">
              {[
                { label:'Score your first match',  href:'/scoreboard',  cta:'Start scoring' },
                { label:'Find a court near you',   href:'/courts',      cta:'Find courts'   },
                { label:'Challenge a player',      href:'/matchmaking', cta:'Find players'  },
              ].map(({ label, href, cta }) => (
                <div key={href} className="flex items-center justify-between bg-white border border-violet-muted/20 rounded-xl p-3">
                  <p className="text-sm text-navy-dark">{label}</p>
                  <a href={href} className="text-xs text-violet font-medium hover:underline">{cta}</a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex items-center gap-3">
          {step > 0 && (
            <button
              onClick={() => setStep(s => (s - 1) as Step)}
              className="px-4 py-2.5 border border-gray-200 text-gray-600 text-sm rounded-xl hover:border-navy-muted transition-all"
            >
              Back
            </button>
          )}
          <Button fullWidth size="lg" disabled={!canAdvance} onClick={advance}>
            {step === 3 ? 'Start playing 🏓' : <>Continue <ChevronRight size={16}/></>}
          </Button>
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-2 mt-4">
          {([0,1,2,3] as Step[]).map(s => (
            <div key={s} className={`w-2 h-2 rounded-full transition-all ${s === step ? 'bg-navy-dark w-6' : s < step ? 'bg-violet-muted' : 'bg-gray-200'}`}/>
          ))}
        </div>
      </div>
    </div>
  );
}

