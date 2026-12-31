import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useWideWidget } from "./useWideWidget";

type ResizeCallback = (
  entries: Array<{
    contentRect: { width: number };
    contentBoxSize: Array<{ inlineSize: number }>;
  }>
) => void;

class MockResizeObserver {
  static instances: MockResizeObserver[] = [];
  callback: ResizeCallback;
  disconnect = vi.fn();
  observe = vi.fn();
  unobserve = vi.fn();

  constructor(callback: ResizeCallback) {
    this.callback = callback;
    MockResizeObserver.instances.push(this);
  }

  trigger(width: number): void {
    this.callback([
      { contentRect: { width }, contentBoxSize: [{ inlineSize: width }] },
    ]);
  }
}

describe("useWideWidget", () => {
  const originalResizeObserver = globalThis.ResizeObserver;

  beforeEach(() => {
    vi.useFakeTimers();
    MockResizeObserver.instances = [];
    globalThis.ResizeObserver =
      MockResizeObserver as unknown as typeof ResizeObserver;
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    globalThis.ResizeObserver = originalResizeObserver;
  });

  const setup = (minWidth = 200) => {
    const element = document.createElement("div");
    const ref = { current: element };
    const onWide = vi.fn();
    renderHook(() => useWideWidget(ref, minWidth, onWide));
    const observer = MockResizeObserver.instances[0];
    return { observer, onWide };
  };

  it("calls onWide after the debounce when width meets the threshold", () => {
    const { observer, onWide } = setup(200);

    observer.trigger(600);
    // Debounced: not called synchronously
    expect(onWide).not.toHaveBeenCalled();

    vi.advanceTimersByTime(150);
    expect(onWide).toHaveBeenCalledTimes(1);
  });

  it("does not call onWide when the widget stays below the threshold", () => {
    const { observer, onWide } = setup(200);

    observer.trigger(100);
    vi.advanceTimersByTime(150);

    expect(onWide).not.toHaveBeenCalled();
  });

  it("debounces rapid resizes into a single notification", () => {
    const { observer, onWide } = setup(200);

    observer.trigger(600);
    vi.advanceTimersByTime(100);
    observer.trigger(700);
    vi.advanceTimersByTime(100);
    observer.trigger(800);
    vi.advanceTimersByTime(150);

    expect(onWide).toHaveBeenCalledTimes(1);
  });

  it("disconnects the observer and clears the timer on unmount", () => {
    const element = document.createElement("div");
    const ref = { current: element };
    const onWide = vi.fn();
    const { unmount } = renderHook(() =>
      useWideWidget(ref, 200, onWide)
    );
    const observer = MockResizeObserver.instances[0];

    observer.trigger(600);
    unmount();
    vi.advanceTimersByTime(500);

    expect(observer.disconnect).toHaveBeenCalledTimes(1);
    expect(onWide).not.toHaveBeenCalled();
  });
});
