import { act, renderHook } from "@testing-library/react";
import { useScrollReached } from "./useScrollReached";

interface Metrics {
  scrollTop?: number;
  scrollLeft?: number;
  scrollHeight?: number;
  scrollWidth?: number;
  clientHeight?: number;
  clientWidth?: number;
}

function createScrollable(metrics: Metrics = {}): HTMLDivElement {
  const el = document.createElement("div");
  const values: Required<Metrics> = {
    scrollTop: 0,
    scrollLeft: 0,
    scrollHeight: 1000,
    scrollWidth: 1000,
    clientHeight: 100,
    clientWidth: 100,
    ...metrics,
  };
  for (const key of Object.keys(values) as (keyof Metrics)[]) {
    Object.defineProperty(el, key, {
      configurable: true,
      get: () => values[key],
      set: (v: number) => {
        values[key] = v;
      },
    });
  }
  return el;
}

const observeMock = vi.fn();
const unobserveMock = vi.fn();
const disconnectMock = vi.fn();
let resizeCallback: ResizeObserverCallback | undefined;

class ResizeObserverMock {
  constructor(callback: ResizeObserverCallback) {
    resizeCallback = callback;
  }
  observe = observeMock;
  unobserve = unobserveMock;
  disconnect = disconnectMock;
}

describe("useScrollReached", () => {
  beforeEach(() => {
    vi.stubGlobal("ResizeObserver", ResizeObserverMock);
    observeMock.mockClear();
    unobserveMock.mockClear();
    disconnectMock.mockClear();
    resizeCallback = undefined;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("should report every edge as not reached before an element is attached", () => {
    const { result } = renderHook(() => useScrollReached());

    expect(result.current.isAtTop).toBe(false);
    expect(result.current.isAtBottom).toBe(false);
    expect(result.current.isAtLeft).toBe(false);
    expect(result.current.isAtRight).toBe(false);
  });

  it("should report top and left as reached when at the start of an overflowing element", () => {
    const el = createScrollable();
    const { result } = renderHook(() => useScrollReached<HTMLDivElement>());

    act(() => result.current.ref(el));

    expect(result.current.isAtTop).toBe(true);
    expect(result.current.isAtLeft).toBe(true);
    expect(result.current.isAtBottom).toBe(false);
    expect(result.current.isAtRight).toBe(false);
  });

  it("should report bottom and right as reached when scrolled to the end", () => {
    const el = createScrollable({ scrollTop: 900, scrollLeft: 900 });
    const { result } = renderHook(() => useScrollReached<HTMLDivElement>());

    act(() => result.current.ref(el));

    expect(result.current.isAtTop).toBe(false);
    expect(result.current.isAtLeft).toBe(false);
    expect(result.current.isAtBottom).toBe(true);
    expect(result.current.isAtRight).toBe(true);
  });

  it("should report every edge as reached when the element does not overflow", () => {
    const el = createScrollable({ scrollHeight: 100, scrollWidth: 100 });
    const { result } = renderHook(() => useScrollReached<HTMLDivElement>());

    act(() => result.current.ref(el));

    expect(result.current).toMatchObject({
      isAtTop: true,
      isAtBottom: true,
      isAtLeft: true,
      isAtRight: true,
    });
  });

  it("should re-measure on scroll events", () => {
    const el = createScrollable();
    const { result } = renderHook(() => useScrollReached<HTMLDivElement>());

    act(() => result.current.ref(el));
    expect(result.current.isAtBottom).toBe(false);

    act(() => {
      el.scrollTop = 900;
      el.dispatchEvent(new Event("scroll"));
    });

    expect(result.current.isAtTop).toBe(false);
    expect(result.current.isAtBottom).toBe(true);
  });

  it("should re-measure when the ResizeObserver fires", () => {
    const el = createScrollable();
    const { result } = renderHook(() => useScrollReached<HTMLDivElement>());

    act(() => result.current.ref(el));
    expect(observeMock).toHaveBeenCalledWith(el);
    expect(result.current.isAtBottom).toBe(false);

    act(() => {
      Object.defineProperty(el, "clientHeight", { value: 1000 });
      resizeCallback!([], {} as ResizeObserver);
    });

    expect(result.current.isAtBottom).toBe(true);
  });

  it("should treat positions within the threshold as reached", () => {
    const el = createScrollable({ scrollTop: 892, scrollLeft: 8 });
    const { result } = renderHook(() =>
      useScrollReached<HTMLDivElement>({ threshold: 8 }),
    );

    act(() => result.current.ref(el));

    expect(result.current.isAtBottom).toBe(true);
    expect(result.current.isAtLeft).toBe(true);
    expect(result.current.isAtTop).toBe(false);
  });

  it("should not treat positions beyond the default threshold as reached", () => {
    const el = createScrollable({ scrollTop: 898 });
    const { result } = renderHook(() => useScrollReached<HTMLDivElement>());

    act(() => result.current.ref(el));

    expect(result.current.isAtBottom).toBe(false);
  });

  it("should keep the same object reference when a scroll does not change any edge", () => {
    const el = createScrollable({ scrollTop: 500 });
    const { result, rerender } = renderHook(() =>
      useScrollReached<HTMLDivElement>(),
    );

    act(() => result.current.ref(el));
    const first = result.current;

    act(() => {
      el.scrollTop = 510;
      el.dispatchEvent(new Event("scroll"));
    });
    rerender();

    expect(result.current).toBe(first);
  });

  it("should observe existing direct children for resizes", () => {
    const el = createScrollable();
    const childA = document.createElement("div");
    const childB = document.createElement("div");
    el.append(childA, childB);
    const { result } = renderHook(() => useScrollReached<HTMLDivElement>());

    act(() => result.current.ref(el));

    expect(observeMock).toHaveBeenCalledWith(el);
    expect(observeMock).toHaveBeenCalledWith(childA);
    expect(observeMock).toHaveBeenCalledWith(childB);
  });

  it("should observe added children and re-measure when children change", async () => {
    const el = createScrollable({ scrollHeight: 100, scrollWidth: 100 });
    const { result } = renderHook(() => useScrollReached<HTMLDivElement>());

    act(() => result.current.ref(el));
    expect(result.current.isAtBottom).toBe(true);

    const child = document.createElement("div");
    await act(async () => {
      Object.defineProperty(el, "scrollHeight", { value: 1000 });
      el.appendChild(child);
    });

    expect(observeMock).toHaveBeenCalledWith(child);
    expect(result.current.isAtBottom).toBe(false);
  });

  it("should unobserve removed children", async () => {
    const el = createScrollable();
    const child = document.createElement("div");
    el.appendChild(child);
    const { result } = renderHook(() => useScrollReached<HTMLDivElement>());

    act(() => result.current.ref(el));

    await act(async () => {
      el.removeChild(child);
    });

    expect(unobserveMock).toHaveBeenCalledWith(child);
  });

  it("should ignore non-element child nodes", async () => {
    const el = createScrollable();
    const text = document.createTextNode("hello");
    const { result } = renderHook(() => useScrollReached<HTMLDivElement>());

    act(() => result.current.ref(el));
    observeMock.mockClear();

    await act(async () => {
      el.appendChild(text);
    });
    await act(async () => {
      el.removeChild(text);
    });

    expect(observeMock).not.toHaveBeenCalled();
    expect(unobserveMock).not.toHaveBeenCalled();
  });

  it("should disconnect both observers and remove the scroll listener on unmount", () => {
    const el = createScrollable();
    const removeSpy = vi.spyOn(el, "removeEventListener");
    const mutationDisconnectSpy = vi.spyOn(
      MutationObserver.prototype,
      "disconnect",
    );
    const { result, unmount } = renderHook(() =>
      useScrollReached<HTMLDivElement>(),
    );

    act(() => result.current.ref(el));
    unmount();

    expect(disconnectMock).toHaveBeenCalledTimes(1);
    expect(mutationDisconnectSpy).toHaveBeenCalledTimes(1);
    expect(removeSpy).toHaveBeenCalledWith("scroll", expect.any(Function));
    mutationDisconnectSpy.mockRestore();
  });
});
