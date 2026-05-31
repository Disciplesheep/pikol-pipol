import { useState } from 'react';
import { Bell, Palette, Info, ChevronRight, Shield, LogOut, Smartphone, Globe } from 'lucide-react';
import { Card, Badge, Avatar } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CURRENT_USER } from '@/data/mockPlayers';
import { formatRating, ratingToSkillLevel } from '@/utils/rating';
import { usePlatform } from '@/hooks/usePlatform';
import { useLanguage } from '@/hooks/useLanguage';
import { useFCM } from '@/hooks/useFCM';
import { useTranslation } from 'react-i18next';

type WinTo = 11 | 15 | 21;

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!value)}
      className={'w-11 h-6 rounded-full transition-colors relative ' + (value ? 'bg-navy-dark' : 'bg-gray-200')}>
      <span className={'absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-sm ' + (value ? 'left-6' : 'left-1')}/>
    </button>
  );
}

interface SettingRowProps {
  icon: React.ReactNode; label: string; sub?: string;
  right?: React.ReactNode; onClick?: () => void; danger?: boolean;
}
function SettingRow({ icon, label, sub, right, onClick, danger }: SettingRowProps) {
  return (
    <button onClick={onClick} disabled={!onClick}
      className={'w-full flex items-center gap-3 py-3 ' + (onClick ? 'hover:bg-gray-50 -mx-4 px-4 rounded-xl transition-all' : '')}>
      <div className={'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ' + (danger ? 'bg-red-50' : 'bg-violet-muted/10')}>
        <span className={danger ? 'text-red-500' : 'text-violet'}>{icon}</span>
      </div>
      <div className="flex-1 text-left">
        <p className={'text-sm font-medium ' + (danger ? 'text-red-600' : 'text-navy-dark')}>{label}</p>
        {sub && <p className="text-xs text-gray-500">{sub}</p>}
      </div>
      {right ?? (onClick && <ChevronRight size={16} className="text-gray-400 flex-shrink-0"/>)}
    </button>
  );
}

export default function Settings() {
  const { t } = useTranslation();
  const platform = usePlatform();
  const { current: locale, locales, setLocale } = useLanguage();
  const { permission, requestPermission } = useFCM();

  const [winTo,    setWinTo]   = useState<WinTo>(11);
  const [sounds,   setSounds]  = useState(true);
  const [haptics,  setHaptics] = useState(true);
  const [theme,    setTheme]   = useState<'system'|'light'|'dark'>('system');

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-navy-dark">{t('nav.settings')}</h1>

      <Card>
        <div className="flex items-center gap-4">
          <Avatar initials={CURRENT_USER.avatar} size="lg"/>
          <div className="flex-1">
            <p className="font-display text-xl text-navy-dark">{CURRENT_USER.name}</p>
            <p className="text-sm text-gray-500">{CURRENT_USER.location}</p>
            <div className="flex gap-2 mt-1 flex-wrap">
              <Badge label={formatRating(CURRENT_USER.rating) + ' rating'} variant="green"/>
              <Badge label={ratingToSkillLevel(CURRENT_USER.rating)} variant="blue"/>
            </div>
          </div>
          <Button size="sm" variant="secondary">Edit</Button>
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-lg text-navy-dark mb-3">Game Preferences</h2>
        <div className="py-3">
          <p className="text-sm font-medium text-navy-dark mb-2">{t('score.playTo')}</p>
          <div className="flex gap-2">
            {([11, 15, 21] as WinTo[]).map(n => (
              <button key={n} onClick={() => setWinTo(n)}
                className={'flex-1 py-2 rounded-xl text-sm font-medium border transition-all ' +
                  (winTo===n ? 'bg-navy-dark text-white border-navy-dark' : 'border-gray-200 text-gray-600 hover:border-navy-muted')}>
                {n}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-1">Win-by-2 always applies</p>
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-lg text-navy-dark mb-3">Language</h2>
        <div className="flex gap-2">
          {locales.map(([code, label]) => (
            <button key={code} onClick={() => setLocale(code)}
              className={'flex-1 py-2 rounded-xl text-sm font-medium border transition-all ' +
                (locale===code ? 'bg-navy-dark text-white border-navy-dark' : 'border-gray-200 text-gray-600 hover:border-navy-muted')}>
              {label}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-lg text-navy-dark mb-3">Notifications</h2>
        <div className="divide-y divide-gray-100">
          <SettingRow
            icon={<Bell size={16}/>}
            label="Push Notifications"
            sub={permission === 'granted' ? 'Enabled' : permission === 'denied' ? 'Blocked in browser settings' : 'Not yet enabled'}
            right={
              permission === 'default'
                ? <Button size="sm" onClick={requestPermission}>Enable</Button>
                : <Badge label={permission} variant={permission==='granted' ? 'green' : 'red'}/>
            }
          />
          <SettingRow icon={<span>🔊</span>} label="Sound Effects" right={<Toggle value={sounds} onChange={setSounds}/>}/>
          {(platform === 'ios' || platform === 'android') && (
            <SettingRow icon={<Smartphone size={16}/>} label="Haptic Feedback" right={<Toggle value={haptics} onChange={setHaptics}/>}/>
          )}
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-lg text-navy-dark mb-3">Appearance</h2>
        <div className="flex gap-2">
          {(['system','light','dark'] as const).map(t => (
            <button key={t} onClick={() => setTheme(t)}
              className={'flex-1 py-2 rounded-xl text-sm font-medium capitalize border transition-all ' +
                (theme===t ? 'bg-navy-dark text-white border-navy-dark' : 'border-gray-200 text-gray-600 hover:border-navy-muted')}>
              {t}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-lg text-navy-dark mb-3">About</h2>
        <div className="divide-y divide-gray-100">
          <SettingRow icon={<Info size={16}/>} label="Version" sub="Pikol Pipol v0.1.0" right={<Badge label="mock data" variant="gray"/>}/>
          <SettingRow icon={<Globe size={16}/>} label="Language" sub={locale === 'en' ? 'English' : 'Filipino'} right={<Badge label={locale} variant="blue"/>}/>
          <SettingRow icon={<Shield size={16}/>} label="Privacy Policy" onClick={() => {}}/>
          <SettingRow icon={<Palette size={16}/>} label="Platform" right={<Badge label={platform} variant={platform==='web' ? 'gray' : 'green'}/>}/>
        </div>
      </Card>

      <Card>
        <div className="divide-y divide-gray-100">
          <SettingRow icon={<LogOut size={16}/>} label={t('auth.signOut')} danger onClick={() => alert('Wire to auth.signOut()')}/>
        </div>
      </Card>
    </div>
  );
}
