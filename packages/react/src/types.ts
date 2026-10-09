export interface UseBooleanReturn {
  value: boolean;
  setTrue: () => void;
  setFalse: () => void;
  toggle: () => void;
  setValue: (value: boolean) => void;
}

export interface UseDisclosureReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  setOpen: (open: boolean) => void;
}

export interface ScrollReached {
  /** The scroll position is at (or within `threshold` of) the top edge. */
  isAtTop: boolean;
  /** The scroll position is at (or within `threshold` of) the bottom edge. */
  isAtBottom: boolean;
  /** The scroll position is at (or within `threshold` of) the left edge. */
  isAtLeft: boolean;
  /** The scroll position is at (or within `threshold` of) the right edge. */
  isAtRight: boolean;
}

export interface UseScrollReachedOptions {
  /** Pixel tolerance when deciding an edge is reached. Defaults to `1`. */
  threshold?: number;
}

export interface UseScrollReachedReturn<
  T extends HTMLElement = HTMLElement,
> extends ScrollReached {
  /** Callback ref to attach to the scrollable element. */
  ref: (element: T | null) => void;
}

export interface UseDebounceValueOptions {
  /** Update immediately on the first change after an idle period. Defaults to `false`. */
  leading?: boolean;
  /** Update with the latest value once `delay` ms pass without further changes. Defaults to `true`. */
  trailing?: boolean;
}
