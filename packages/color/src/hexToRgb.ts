import type { RGBColor } from "./types";

/**
 * Convert a hexadecimal color code to its corresponding RGBA representation.
 * @param {string} hex - The hexadecimal color code to be converted.
 * @returns {RGBColor} - An object containing the RGBA values.
 * @example
 * ```
 * import { hexToRgb } from "@library/color";
 *
 * hexToRgb("#f00"); // { r: 255, g: 0, b: 0, a: 1 }
 * hexToRgb("#f000"); // { r: 255, g: 0, b: 0, a: 0 }
 * hexToRgb("#7f11e0"); // { r: 127, g: 17, b: 224, a: 1 }
 * hexToRgb("#11223344"); // { r: 17, g: 34, b: 51, a: 0.27 }
 * ```
 */
export function hexToRgb(hex: string): RGBColor {
  hex = hex[0] === "#" ? hex.slice(1) : hex;
  if (hex.length === 3 || hex.length === 4) {
    hex =
      hex[0]! +
      hex[0] +
      hex[1] +
      hex[1] +
      hex[2] +
      hex[2] +
      (hex[3] || "") +
      (hex[3] || "");
  }
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const a = +(parseInt(hex.slice(6, 8) || "ff", 16) / 255).toFixed(2);
  return {
    r,
    g,
    b,
    a,
  };
}
