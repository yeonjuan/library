import type { HSLColor, RGBColor } from "./types";
import { rgbToHsl } from "./rgbToHsl";

describe("rgbToHsl", () => {
  test.each<[RGBColor, HSLColor]>([
    [
      { r: 255, g: 0, b: 0 },
      { h: 0, s: 100, l: 50 },
    ],
    [
      { r: 0, g: 255, b: 0 },
      { h: 120, s: 100, l: 50 },
    ],
    [
      { r: 0, g: 0, b: 255 },
      { h: 240, s: 100, l: 50 },
    ],
    [
      { r: 255, g: 255, b: 255 },
      { h: 0, s: 0, l: 100 },
    ],
    [
      { r: 0, g: 0, b: 0 },
      { h: 0, s: 0, l: 0 },
    ],
    [
      { r: 128, g: 128, b: 128 },
      { h: 0, s: 0, l: 50 },
    ],
    [
      { r: 255, g: 165, b: 0 },
      { h: 39, s: 100, l: 50 },
    ],
    [
      { r: 255, g: 0, b: 128 },
      { h: 330, s: 100, l: 50 },
    ],
    [
      { r: 255, g: 99, b: 71 },
      { h: 9, s: 100, l: 64 },
    ],
    [
      { r: 0, g: 128, b: 128 },
      { h: 180, s: 100, l: 25 },
    ],
    [
      { r: 75, g: 0, b: 130 },
      { h: 275, s: 100, l: 25 },
    ],
    [
      { r: 173, g: 216, b: 230 },
      { h: 195, s: 53, l: 79 },
    ],
    [
      { r: 255, g: 0, b: 0, a: 1 },
      { h: 0, s: 100, l: 50, a: 1 },
    ],
    [
      { r: 0, g: 255, b: 0, a: 0.5 },
      { h: 120, s: 100, l: 50, a: 0.5 },
    ],
    [
      { r: 0, g: 0, b: 0, a: 0 },
      { h: 0, s: 0, l: 0, a: 0 },
    ],
  ])("converts %o to %o", (input, expected) => {
    expect(rgbToHsl(input)).toEqual(expected);
  });
});
