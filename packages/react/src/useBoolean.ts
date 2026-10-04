import { useCallback, useMemo, useState } from "react";
import type { UseBooleanReturn } from "./types";

/**
 * Primitive boolean flag with stable action callbacks.
 * @param {boolean} [initial=false] - The initial boolean value.
 * @returns {UseBooleanReturn} - The current value plus `setTrue`, `setFalse`, `toggle`, and `setValue` actions.
 * @example
 * ```
 * import { useBoolean } from "@library/react";
 *
 * const { value, setTrue, setFalse, toggle, setValue } = useBoolean(false);
 *
 * setTrue(); // value becomes true
 * setFalse(); // value becomes false
 * toggle(); // value flips
 * setValue(true); // value set explicitly
 * ```
 */
export function useBoolean(initial = false): UseBooleanReturn {
  const [value, setValue] = useState(initial);
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  const toggle = useCallback(() => setValue((v) => !v), []);
  return useMemo(
    () => ({ value, setTrue, setFalse, toggle, setValue }),
    [value, setTrue, setFalse, toggle, setValue],
  );
}
