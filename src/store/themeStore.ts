import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'system' | 'light' | 'dark';

interface ThemeState {
  theme:     Theme;
  setTheme:  (t: Theme) => void;
  effective: () => 'light' | 'dark';
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'system',

      setTheme: (theme) => {
        set({ theme });
        applyTheme(theme);
      },

      effective: () => {
        const { theme } = get();
        if (theme === 'system') {
          return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        return theme;
      },
    }),
    { name: 'pikol-pipol-theme' },
  ),
);

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const isDark =
    theme === 'dark' ||
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  root.classList.toggle('dark', isDark);
}

/** Call once on app boot to apply saved theme. */
export function initTheme() {
  const saved = JSON.parse(
    localStorage.getItem('pikol-pipol-theme') ?? '{}',
  ) as { state?: { theme?: Theme } };
  applyTheme(saved?.state?.theme ?? 'system');
}
