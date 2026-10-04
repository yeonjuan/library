import { clamp } from "./clamp";

describe("clamp", () => {
  test.each([
    [5, 0, 10, 5],
    [-5, 0, 10, 0],
    [15, 0, 10, 10],
    [0, 0, 10, 0],
    [10, 0, 10, 10],
  ])("clamp(%i, %i, %i) = %i", (value, min, max, expected) => {
    expect(clamp(value, min, max)).toBe(expected);
  });
});
