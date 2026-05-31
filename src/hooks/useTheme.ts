import { useEffect } from 'react';
import { useThemeStore, applyTheme } from '@/store/themeStore';

/** Syncs system preference changes and exposes theme controls. */
export function useTheme() {
  const { theme, setTheme, effective } = useThemeStore();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => { if (theme === 'system') applyTheme('system'); };
    mq.addEventListener('change', onChange);
    applyTheme(theme);
    return () => mq.removeEventListener('change', onChange);
  }, [theme]);

  return { theme, setTheme, isDark: effective() === 'dark' };
}
