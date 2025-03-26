import { RGBColor } from "./types";

const hex = (num: number) => {
  const hex = num.toString(16);
  return hex.length === 1 ? `0${hex}` : hex;
};

/**
 * @param {RGBColor} rgb An object containing the RGBA values.
 * @returns {string} The hexadecimal color code
 *
 * @example
 * ```ts
 * rgbToHex({ r: 255, g: 99, b: 71 }); // "#ff6347"
 * rgbToHex({ r: 255, g: 99, b: 71, a: 0.5 }); // "#ff634780"
 * ```
 */
export function rgbToHex(rgb: RGBColor): string {
  const { r, g, b, a } = rgb;
  let ret = `#${hex(r)}${hex(g)}${hex(b)}`;
  if (typeof a === "number" && a >= 0 && a <= 1) {
    ret += hex(parseInt((255 * a).toFixed(0)));
  }
  return ret;
}
