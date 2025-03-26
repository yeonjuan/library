import { rgbToCssString } from "./rgbToCssString";
import type { RGBColor } from "./types";

describe("rgbToCssString", () => {
  test.each<[desc: string, input: RGBColor, expected: string]>([
    ["rgb string without alpha", { r: 255, g: 0, b: 128 }, "rgb(255, 0, 128)"],
    [
      "rgba string with alpha 0.5",
      { r: 255, g: 0, b: 128, a: 0.5 },
      "rgba(255, 0, 128, 0.5)",
    ],
    [
      "rgba string with alpha 0",
      { r: 0, g: 0, b: 0, a: 0 },
      "rgba(0, 0, 0, 0)",
    ],
    [
      "rgba string with alpha 1",
      { r: 255, g: 255, b: 255, a: 1 },
      "rgba(255, 255, 255, 1)",
    ],
  ])("%s", (_, input, expected) => {
    expect(rgbToCssString(input)).toBe(expected);
  });
});
