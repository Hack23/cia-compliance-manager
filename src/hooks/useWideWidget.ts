import { useEffect, useRef, type RefObject } from "react";
import { isNullish } from "../utils/typeGuards";

/**
 * Call back when the widget around `contentRef` is at least `minWidth` wide.
 *
 * Observes the scrolling widget body, the same box the container-query CSS
 * measures, and debounces resizes by 150ms. It never reports a widget becoming
 * narrow again, so callers can expand content without later collapsing it.
 *
 * @param contentRef - Element inside the widget
 * @param minWidth - Width in pixels that counts as wide
 * @param onWide - Called each time a resize ends at or above `minWidth`
 */
export function useWideWidget(
  contentRef: RefObject<HTMLElement | null>,
  minWidth: number,
  onWide: () => void
): void {
  const onWideRef = useRef(onWide);
  useEffect(() => {
    onWideRef.current = onWide;
  });

  useEffect(() => {
    if (
      typeof document === "undefined" ||
      typeof ResizeObserver === "undefined"
    ) {
      return undefined;
    }

    const widgetElement =
      contentRef.current?.closest<HTMLElement>(".widget-body") ??
      contentRef.current;

    if (isNullish(widgetElement)) {
      return undefined;
    }

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    const getInlineSize = (entry: ResizeObserverEntry): number => {
      const { contentBoxSize, contentRect } = entry;
      const boxSize = contentBoxSize as
        | ResizeObserverSize
        | readonly ResizeObserverSize[]
        | undefined;

      if (Array.isArray(boxSize)) {
        if (boxSize.length > 0) {
          return boxSize[0].inlineSize;
        }

        return contentRect.width;
      }

      const singleBoxSize = boxSize as ResizeObserverSize | undefined;

      if (!isNullish(singleBoxSize)) {
        return singleBoxSize.inlineSize;
      }

      return contentRect.width;
    };

    const notifyWhenWide = (getObservedInlineSize: () => number): void => {
      if (resizeTimer !== undefined) {
        clearTimeout(resizeTimer);
      }

      resizeTimer = setTimeout((): void => {
        if (getObservedInlineSize() >= minWidth) {
          onWideRef.current();
        }
      }, 150);
    };

    const observer = new ResizeObserver(
      (entries: readonly ResizeObserverEntry[]): void => {
        const [entry] = entries;

        if (isNullish(entry)) {
          return;
        }

        notifyWhenWide(() => getInlineSize(entry));
      }
    );

    observer.observe(widgetElement);
    notifyWhenWide(() => widgetElement.getBoundingClientRect().width);

    return (): void => {
      observer.disconnect();

      if (resizeTimer !== undefined) {
        clearTimeout(resizeTimer);
      }
    };
  }, [contentRef, minWidth]);
}
