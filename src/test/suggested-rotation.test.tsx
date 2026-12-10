import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { chooseSuggestedSet, useSuggestedRotation } from '@/lib/suggested-rotation';

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });

describe('Suggested profile rotation', () => {
  it('includes all ten new photos in the pool of forty', () => {
    const selected = chooseSuggestedSet(40, Array.from({ length: 30 }, (_, i) => i));
    expect([...selected].sort((a, b) => a - b)).toEqual([30, 31, 32, 33, 34, 35, 36, 37, 38, 39]);
  });
  it('includes the ten newly added photos in the pool of thirty', () => {
    const selected = chooseSuggestedSet(30, Array.from({ length: 20 }, (_, i) => i));
    expect([...selected].sort((a, b) => a - b)).toEqual([20, 21, 22, 23, 24, 25, 26, 27, 28, 29]);
  });

  it('shows ten distinct photos out of twenty', () => {
    const selected = chooseSuggestedSet(20);
    expect(selected).toHaveLength(10);
    expect(new Set(selected).size).toBe(10);
    expect(selected.every(index => index >= 0 && index < 20)).toBe(true);
  });

  it('changes to the other ten photos at 30 seconds, not before', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useSuggestedRotation(20));
    const first = [...result.current];
    act(() => { vi.advanceTimersByTime(29_999); });
    expect(result.current).toEqual(first);
    act(() => { vi.advanceTimersByTime(1); });
    expect(result.current).toHaveLength(10);
    expect(result.current.every(index => !first.includes(index))).toBe(true);
    const second = [...result.current];
    act(() => { vi.advanceTimersByTime(30_000); });
    expect(result.current.every(index => !second.includes(index))).toBe(true);
  });

  it('draws a fresh set on every new mount or refresh', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0);
    const first = renderHook(() => useSuggestedRotation(20));
    const firstSet = [...first.result.current];
    first.unmount();
    random.mockReturnValue(0.999);
    const second = renderHook(() => useSuggestedRotation(20));
    expect(second.result.current).not.toEqual(firstSet);
  });

  it('clears the rotation timer when leaving the page', () => {
    vi.useFakeTimers();
    const { unmount } = renderHook(() => useSuggestedRotation(20));
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});