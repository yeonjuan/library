import { act, renderHook } from "@testing-library/react";
import { useBoolean } from "./useBoolean";

describe("useBoolean", () => {
  it("should default to false when no initial value is given", () => {
    const { result } = renderHook(() => useBoolean());

    expect(result.current.value).toBe(false);
  });

  it("should use the given initial value", () => {
    const { result } = renderHook(() => useBoolean(true));

    expect(result.current.value).toBe(true);
  });

  it("should set the value to true via setTrue", () => {
    const { result } = renderHook(() => useBoolean(false));

    act(() => result.current.setTrue());
    expect(result.current.value).toBe(true);
  });

  it("should set the value to false via setFalse", () => {
    const { result } = renderHook(() => useBoolean(true));

    act(() => result.current.setFalse());
    expect(result.current.value).toBe(false);
  });

  it("should flip the value each time toggle is called", () => {
    const { result } = renderHook(() => useBoolean(false));

    act(() => result.current.toggle());
    expect(result.current.value).toBe(true);

    act(() => result.current.toggle());
    expect(result.current.value).toBe(false);
  });

  it("should allow setting an explicit value via setValue", () => {
    const { result } = renderHook(() => useBoolean(false));

    act(() => result.current.setValue(true));
    expect(result.current.value).toBe(true);
  });

  it("should return the same object reference across re-renders with no state change", () => {
    const { result, rerender } = renderHook(() => useBoolean(false));
    const first = result.current;

    rerender();

    expect(result.current).toBe(first);
  });

  it("should return a new object reference when the value changes", () => {
    const { result } = renderHook(() => useBoolean(false));
    const first = result.current;

    act(() => result.current.toggle());

    expect(result.current).not.toBe(first);
  });
});
