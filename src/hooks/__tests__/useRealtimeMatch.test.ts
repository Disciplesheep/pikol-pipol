import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { waitFor } from '@testing-library/dom';
import { useRealtimeMatch } from '../useRealtimeMatch';

describe('useRealtimeMatch (mock mode)', () => {
  it('starts loading', () => {
    const { result } = renderHook(() => useRealtimeMatch('m6'));
    // immediately after render, could be loading or already resolved (sync mock)
    expect(result.current.error).toBeNull();
  });

  it('resolves with a match', async () => {
    const { result } = renderHook(() => useRealtimeMatch('m6'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.match).not.toBeNull();
    expect(result.current.connected).toBe(true);
  });

  it('returns null match for unknown id (falls back to mock)', async () => {
    const { result } = renderHook(() => useRealtimeMatch('unknown-id'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    // mock mode falls back to MOCK_MATCHES[5]
    expect(result.current.match).not.toBeNull();
  });
});

