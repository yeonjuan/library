import { useMemo } from "react";
import { useBoolean } from "./useBoolean.js";
import type { UseDisclosureReturn } from "./types";

/**
 * Open/close state for dialogs, popovers, menus, expandable sections.
 * @param {boolean} [initial=false] - The initial open state.
 * @returns {UseDisclosureReturn} - `isOpen` plus `open`, `close`, `toggle`, and `setOpen` actions.
 * @example
 * ```
 * import { useDisclosure } from "@library/react";
 *
 * const { isOpen, open, close, toggle, setOpen } = useDisclosure(false);
 *
 * open(); // isOpen becomes true
 * close(); // isOpen becomes false
 * toggle(); // isOpen flips
 * setOpen(true); // isOpen set explicitly
 * ```
 */
export function useDisclosure(initial = false): UseDisclosureReturn {
  const { value, setTrue, setFalse, toggle, setValue } = useBoolean(initial);
  return useMemo(
    () => ({
      isOpen: value,
      open: setTrue,
      close: setFalse,
      toggle,
      setOpen: setValue,
    }),
    [value, setTrue, setFalse, toggle, setValue],
  );
}
