import { useEffect, useMemo, useState } from "react";
import type {
  ScrollReached,
  UseScrollReachedOptions,
  UseScrollReachedReturn,
} from "./types";

const INITIAL: ScrollReached = {
  isAtTop: false,
  isAtBottom: false,
  isAtLeft: false,
  isAtRight: false,
};

/**
 * Tracks whether a scrollable element has been scrolled to each of its edges.
 * Re-measures on `scroll`, when the element or any of its direct children resizes
 * (via `ResizeObserver`), and when direct children are added or removed
 * (via `MutationObserver`), so content loaded later is accounted for without a scroll.
 * @param {UseScrollReachedOptions} [options] - `threshold` is the pixel tolerance for treating an edge as reached (default `1`).
 * @returns {UseScrollReachedReturn} - A callback `ref` to attach to the scrollable element plus `isAtTop`, `isAtBottom`, `isAtLeft`, and `isAtRight` flags.
 * @example
 * ```
 * import { useScrollReached } from "@library/react";
 *
 * const { ref, isAtBottom } = useScrollReached<HTMLDivElement>({ threshold: 8 });
 *
 * <div ref={ref} style={{ overflow: "auto", height: 300 }}>
 *   {items}
 *   {isAtBottom && <LoadMore />}
 * </div>
 * ```
 */
export function useScrollReached<T extends HTMLElement = HTMLElement>(
  options: UseScrollReachedOptions = {},
): UseScrollReachedReturn<T> {
  const { threshold = 1 } = options;
  const [element, setElement] = useState<T | null>(null);
  const [reached, setReached] = useState<ScrollReached>(INITIAL);

  useEffect(() => {
    if (!element) return;

    const measure = () => {
      const {
        scrollTop,
        scrollHeight,
        clientHeight,
        scrollLeft,
        scrollWidth,
        clientWidth,
      } = element;
      const next: ScrollReached = {
        isAtTop: scrollTop <= threshold,
        isAtBottom: scrollTop + clientHeight >= scrollHeight - threshold,
        isAtLeft: scrollLeft <= threshold,
        isAtRight: scrollLeft + clientWidth >= scrollWidth - threshold,
      };
      setReached((prev) =>
        prev.isAtTop === next.isAtTop &&
        prev.isAtBottom === next.isAtBottom &&
        prev.isAtLeft === next.isAtLeft &&
        prev.isAtRight === next.isAtRight
          ? prev
          : next,
      );
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(element);
    for (const child of element.children) {
      resizeObserver.observe(child);
    }

    const mutationObserver = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) resizeObserver.observe(node);
        }
        for (const node of record.removedNodes) {
          if (node instanceof Element) resizeObserver.unobserve(node);
        }
      }
      measure();
    });
    mutationObserver.observe(element, { childList: true });

    element.addEventListener("scroll", measure);

    return () => {
      mutationObserver.disconnect();
      resizeObserver.disconnect();
      element.removeEventListener("scroll", measure);
    };
  }, [element, threshold]);

  return useMemo(() => ({ ref: setElement, ...reached }), [reached]);
}
