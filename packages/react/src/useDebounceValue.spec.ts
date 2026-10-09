import { act, renderHook } from "@testing-library/react";
import { useDebounceValue } from "./useDebounceValue";
import type { UseDebounceValueOptions } from "./types";

interface Props {
  value: string;
  delay?: number;
  options?: UseDebounceValueOptions;
}

function render(initial: Props) {
  return renderHook(
    ({ value, delay = 100, options }: Props) =>
      useDebounceValue(value, delay, options),
    { initialProps: initial },
  );
}

describe("useDebounceValue", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should return the initial value immediately", () => {
    const { result } = render({ value: "a" });

    expect(result.current).toBe("a");
  });

  it("should not update until delay has passed (trailing by default)", () => {
    const { result, rerender } = render({ value: "a" });

    rerender({ value: "b" });
    expect(result.current).toBe("a");

    act(() => vi.advanceTimersByTime(99));
    expect(result.current).toBe("a");

    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe("b");
  });

  it("should reset the timer on each change and emit only the latest value", () => {
    const { result, rerender } = render({ value: "a" });

    rerender({ value: "b" });
    act(() => vi.advanceTimersByTime(60));
    rerender({ value: "c" });
    act(() => vi.advanceTimersByTime(60));
    expect(result.current).toBe("a");

    act(() => vi.advanceTimersByTime(40));
    expect(result.current).toBe("c");
  });

  it("should update immediately on the leading edge when leading is enabled", () => {
    const { result, rerender } = render({
      value: "a",
      options: { leading: true },
    });

    rerender({ value: "b", options: { leading: true } });
    expect(result.current).toBe("b");
  });

  it("should emit the latest value on the trailing edge after a leading update", () => {
    const { result, rerender } = render({
      value: "a",
      options: { leading: true },
    });

    rerender({ value: "b", options: { leading: true } });
    rerender({ value: "c", options: { leading: true } });
    expect(result.current).toBe("b");

    act(() => vi.advanceTimersByTime(100));
    expect(result.current).toBe("c");
  });

  it("should treat a change after the window closes as a new leading edge", () => {
    const { result, rerender } = render({
      value: "a",
      options: { leading: true },
    });

    rerender({ value: "b", options: { leading: true } });
    act(() => vi.advanceTimersByTime(100));

    rerender({ value: "c", options: { leading: true } });
    expect(result.current).toBe("c");
  });

  it("should ignore changes inside the window when trailing is disabled", () => {
    const options = { leading: true, trailing: false };
    const { result, rerender } = render({ value: "a", options });

    rerender({ value: "b", options });
    expect(result.current).toBe("b");

    rerender({ value: "c", options });
    act(() => vi.advanceTimersByTime(100));
    expect(result.current).toBe("b");
  });

  it("should never update when both leading and trailing are disabled", () => {
    const options = { leading: false, trailing: false };
    const { result, rerender } = render({ value: "a", options });

    rerender({ value: "b", options });
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current).toBe("a");
  });

  it("should respect the given delay", () => {
    const { result, rerender } = render({ value: "a", delay: 500 });

    rerender({ value: "b", delay: 500 });
    act(() => vi.advanceTimersByTime(499));
    expect(result.current).toBe("a");

    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe("b");
  });

  it("should clear a pending timer on unmount", () => {
    const { rerender, unmount } = render({ value: "a" });

    rerender({ value: "b" });
    expect(vi.getTimerCount()).toBe(1);

    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("should unmount cleanly when no timer is pending", () => {
    const { unmount } = render({ value: "a" });

    expect(() => unmount()).not.toThrow();
  });
});
