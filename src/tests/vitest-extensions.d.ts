/**
 * Ambient test-environment declarations.
 *
 * Matcher augmentation comes from jest-dom's own vitest entry point
 * (imported below) - do not hand-declare Assertion matchers here; that
 * previously duplicated Vitest's core matchers across several files.
 * Note: test files should import expect/describe/it from "vitest"
 * explicitly - the global expect's Assertion type is not augmented by
 * the module augmentation above.
 * This file also declares the DOM-observer globals jsdom does not provide.
 */
/// <reference types="vitest/globals" />
import "@testing-library/jest-dom";

// jest-dom v8 ships its own Vitest augmentation (Assertion<R, T>); import
// it here so every test file - whether it imports expect from "vitest" or
// uses the global - sees the DOM matchers. Do not hand-declare matchers.
import "@testing-library/jest-dom/vitest";


// Add DOM testing mock types
declare global {
  // Add VITEST_COVERAGE property to window
  interface Window {
    VITEST_COVERAGE?: boolean;
  }

  // Add ResizeObserver mock
  class ResizeObserver {
    constructor(callback: ResizeObserverCallback);
    observe(target: Element, options?: ResizeObserverOptions): void;
    unobserve(target: Element): void;
    disconnect(): void;
  }

  interface ResizeObserverCallback {
    (entries: ResizeObserverEntry[], observer: ResizeObserver): void;
  }

  interface ResizeObserverSize {
    readonly inlineSize: number;
    readonly blockSize: number;
  }

  // IntersectionObserver types
  class IntersectionObserver {
    readonly root: Element | null;
    readonly rootMargin: string;
    readonly thresholds: ReadonlyArray<number>;

    constructor(
      callback: IntersectionObserverCallback,
      options?: IntersectionObserverInit
    );

    observe(target: Element): void;
    unobserve(target: Element): void;
    disconnect(): void;
    takeRecords(): IntersectionObserverEntry[];
  }

  interface IntersectionObserverCallback {
    (
      entries: IntersectionObserverEntry[],
      observer: IntersectionObserver
    ): void;
  }
}
