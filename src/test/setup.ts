import '@testing-library/jest-dom';
import { vi, beforeAll, afterAll } from 'vitest';

const originalError = console.error;
beforeAll(() => {
  console.error = (...args: unknown[]) => {
    const msg = typeof args[0] === 'string' ? args[0] : '';
    if (msg.includes('act(') || msg.includes('Warning:')) return;
    originalError(...args);
  };
});
afterAll(() => { console.error = originalError; });

vi.mock('@capacitor/haptics', () => ({
  Haptics:          { impact: vi.fn(), notification: vi.fn(), selectionStart: vi.fn(), selectionEnd: vi.fn() },
  ImpactStyle:      { Light: 'LIGHT', Medium: 'MEDIUM', Heavy: 'HEAVY' },
  NotificationType: { Success: 'SUCCESS', Warning: 'WARNING', Error: 'ERROR' },
}));

vi.mock('@capacitor/network', () => ({
  Network: {
    getStatus:   vi.fn(() => Promise.resolve({ connected: true, connectionType: 'wifi' })),
    addListener: vi.fn(() => Promise.resolve({ remove: vi.fn() })),
  },
}));

vi.mock('@capacitor/splash-screen', () => ({
  SplashScreen: { hide: vi.fn() },
}));

vi.mock('@/services/firebase', () => ({
  db:      {},
  auth:    { currentUser: null, onAuthStateChanged: vi.fn() },
  storage: {},
  default: {},
}));

const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem:    (k: string) => store[k] ?? null,
    setItem:    (k: string, v: string) => { store[k] = v; },
    removeItem: (k: string) => { delete store[k]; },
    clear:      () => { store = {}; },
  };
})();
Object.defineProperty(window, 'localStorage', { value: localStorageMock });
