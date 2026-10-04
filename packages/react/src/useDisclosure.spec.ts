import { act, renderHook } from "@testing-library/react";
import { useDisclosure } from "./useDisclosure";

describe("useDisclosure", () => {
  it("should default to closed when no initial value is given", () => {
    const { result } = renderHook(() => useDisclosure());

    expect(result.current.isOpen).toBe(false);
  });

  it("should use the given initial value", () => {
    const { result } = renderHook(() => useDisclosure(true));

    expect(result.current.isOpen).toBe(true);
  });

  it("should open via open", () => {
    const { result } = renderHook(() => useDisclosure(false));

    act(() => result.current.open());
    expect(result.current.isOpen).toBe(true);
  });

  it("should close via close", () => {
    const { result } = renderHook(() => useDisclosure(true));

    act(() => result.current.close());
    expect(result.current.isOpen).toBe(false);
  });

  it("should flip isOpen each time toggle is called", () => {
    const { result } = renderHook(() => useDisclosure(false));

    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(true);

    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(false);
  });

  it("should allow setting isOpen explicitly via setOpen", () => {
    const { result } = renderHook(() => useDisclosure(false));

    act(() => result.current.setOpen(true));
    expect(result.current.isOpen).toBe(true);
  });

  it("should return the same object reference across re-renders with no state change", () => {
    const { result, rerender } = renderHook(() => useDisclosure(false));
    const first = result.current;

    rerender();

    expect(result.current).toBe(first);
  });

  it("should return a new object reference when isOpen changes", () => {
    const { result } = renderHook(() => useDisclosure(false));
    const first = result.current;

    act(() => result.current.toggle());

    expect(result.current).not.toBe(first);
  });
});
