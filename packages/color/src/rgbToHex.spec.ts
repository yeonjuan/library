import type { RGBColor } from "../dist";
import { rgbToHex } from "./rgbToHex";

describe("rgbToHex", () => {
  test.each([
    [{ r: 255, g: 0, b: 0 }, "#ff0000"],
    [{ r: 0, g: 255, b: 0 }, "#00ff00"],
    [{ r: 0, g: 0, b: 255 }, "#0000ff"],
    [{ r: 255, g: 255, b: 255 }, "#ffffff"],
    [{ r: 0, g: 0, b: 0 }, "#000000"],
    [{ r: 255, g: 165, b: 0 }, "#ffa500"],
    [{ r: 255, g: 0, b: 0, a: 1 }, "#ff0000ff"],
    [{ r: 255, g: 0, b: 0, a: 0.5 }, "#ff000080"],
    [{ r: 255, g: 0, b: 0, a: 0 }, "#ff000000"],
    [{ r: 255, g: 0, b: 0, a: 0.123 }, "#ff00001f"],
  ])("converts %o to %s", (input: RGBColor, expected: string) => {
    expect(rgbToHex(input)).toBe(expected);
  });
});
