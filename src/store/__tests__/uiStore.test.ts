import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useUIStore } from '../uiStore';

describe('uiStore — toasts', () => {
  beforeEach(() => useUIStore.getState().clearToasts());

  it('starts with empty toasts', () => {
    expect(useUIStore.getState().toasts).toHaveLength(0);
  });

  it('adds a toast', () => {
    useUIStore.getState().addToast({ type: 'success', title: 'Done!', duration: 0 });
    expect(useUIStore.getState().toasts).toHaveLength(1);
    expect(useUIStore.getState().toasts[0].title).toBe('Done!');
  });

  it('removes a toast by id', () => {
    useUIStore.getState().addToast({ type: 'info', title: 'Hey', duration: 0 });
    const { id } = useUIStore.getState().toasts[0];
    useUIStore.getState().removeToast(id);
    expect(useUIStore.getState().toasts).toHaveLength(0);
  });

  it('clears all toasts', () => {
    useUIStore.getState().addToast({ type: 'success', title: 'A', duration: 0 });
    useUIStore.getState().addToast({ type: 'error',   title: 'B', duration: 0 });
    useUIStore.getState().clearToasts();
    expect(useUIStore.getState().toasts).toHaveLength(0);
  });

  it('auto-removes toast after duration', () => {
    vi.useFakeTimers();
    useUIStore.getState().addToast({ type: 'success', title: 'Temp', duration: 1000 });
    expect(useUIStore.getState().toasts).toHaveLength(1);
    vi.advanceTimersByTime(1100);
    expect(useUIStore.getState().toasts).toHaveLength(0);
    vi.useRealTimers();
  });

  it('persists toast with duration 0', () => {
    vi.useFakeTimers();
    useUIStore.getState().addToast({ type: 'error', title: 'Persist', duration: 0 });
    vi.advanceTimersByTime(10_000);
    expect(useUIStore.getState().toasts).toHaveLength(1);
    vi.useRealTimers();
  });
});
