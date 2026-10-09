import { useEffect, useRef, useState } from "react";
import type { UseDebounceValueOptions } from "./types";

/**
 * Debounces a changing value. Follows lodash `debounce` semantics: with `trailing` (default)
 * the debounced value updates once `delay` ms pass without further changes; with `leading`
 * the first change after an idle period is applied immediately. Both can be combined.
 * With both disabled the debounced value never updates.
 * @param {T} value - The value to debounce.
 * @param {number} delay - Debounce wait in milliseconds.
 * @param {UseDebounceValueOptions} [options] - `leading` (default `false`) and `trailing` (default `true`).
 * @returns {T} - The debounced value.
 * @example
 * ```
 * import { useDebounceValue } from "@library/react";
 *
 * const [query, setQuery] = useState("");
 * const debouncedQuery = useDebounceValue(query, 300);
 * // debouncedQuery updates 300ms after the user stops typing
 *
 * const immediate = useDebounceValue(query, 300, { leading: true, trailing: false });
 * // immediate updates on the first keystroke, then ignores changes for 300ms
 * ```
 */
export function useDebounceValue<T>(
  value: T,
  delay: number,
  options: UseDebounceValueOptions = {},
): T {
  const { leading = false, trailing = true } = options;
  const [debounced, setDebounced] = useState(value);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMountRef = useRef(true);

  useEffect(() => {
    if (isMountRef.current) {
      isMountRef.current = false;
      return;
    }

    if (timerRef.current === null) {
      if (leading) setDebounced(value);
    } else {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      if (trailing) setDebounced(value);
    }, delay);
  }, [value, delay, leading, trailing]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    },
    [],
  );

  return debounced;
}
