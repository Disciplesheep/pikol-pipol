import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useScorekeeping } from '../useScorekeeping';

function setup(winTo = 11) {
  return renderHook(() => useScorekeeping({ matchId: 'test', winTo }));
}

describe('useScorekeeping — initial state', () => {
  it('starts at 0–0', () => {
    const { result } = setup();
    expect(result.current.state.scores).toEqual([0, 0]);
  });

  it('starts with server 2 (first serve rule)', () => {
    const { result } = setup();
    expect(result.current.state.serverNumber).toBe(2);
    expect(result.current.state.serving).toBe(0);
  });

  it('is not game over at start', () => {
    const { result } = setup();
    expect(result.current.state.gameOver).toBe(false);
  });

  it('reports score announcement correctly', () => {
    const { result } = setup();
    const score = result.current.announceScore();
    expect(score).toMatch(/^\d+ - \d+ - [12]$/);
  });
});

describe('useScorekeeping — scoring', () => {
  it('increments score for serving team', () => {
    const { result } = setup();
    act(() => { result.current.awardPoint(0); });
    expect(result.current.state.scores[0]).toBe(1);
  });

  it('side-out: receiving team wins rally → they serve', () => {
    const { result } = setup();
    act(() => { result.current.awardPoint(1); });
    expect(result.current.state.scores[1]).toBe(1);
    expect(result.current.state.serving).toBe(1);
  });

  it('records point in history', () => {
    const { result } = setup();
    act(() => { result.current.awardPoint(0); });
    expect(result.current.state.pointHistory).toHaveLength(1);
    expect(result.current.state.pointHistory[0].team).toBe(0);
  });
});

describe('useScorekeeping — undo', () => {
  it('reverts last point', () => {
    const { result } = setup();
    act(() => { result.current.awardPoint(0); });
    act(() => { result.current.undoPoint(); });
    expect(result.current.state.scores).toEqual([0, 0]);
    expect(result.current.state.pointHistory).toHaveLength(0);
  });

  it('no-op undo on empty history', () => {
    const { result } = setup();
    act(() => { result.current.undoPoint(); });
    expect(result.current.state.scores).toEqual([0, 0]);
  });
});

describe('useScorekeeping — win detection', () => {
  it('detects win at 11', () => {
    const hook = setup(11);
    for (let i = 0; i < 11; i++) act(() => { hook.result.current.awardPoint(0); });
    expect(hook.result.current.state.gameOver).toBe(true);
    expect(hook.result.current.state.winnerId).toBe(0);
  });

  it('no win at 10–10 (need win by 2)', () => {
    const hook = setup(11);
    for (let i = 0; i < 10; i++) act(() => { hook.result.current.awardPoint(0); });
    for (let i = 0; i < 10; i++) act(() => { hook.result.current.awardPoint(1); });
    expect(hook.result.current.state.gameOver).toBe(false);
  });
});

describe('useScorekeeping — reset', () => {
  it('resets to initial state', () => {
    const { result } = setup();
    act(() => { result.current.awardPoint(0); result.current.awardPoint(0); });
    act(() => { result.current.resetMatch(); });
    expect(result.current.state.scores).toEqual([0, 0]);
    expect(result.current.state.pointHistory).toHaveLength(0);
    expect(result.current.state.gameOver).toBe(false);
  });
});
