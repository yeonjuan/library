import type { RGBColor } from "./types";

/**
 * Converts an RGB or RGBA color object into a CSS color string.
 *
 * If the alpha (`a`) value is provided, it returns a `rgba(r, g, b, a)` string.
 * Otherwise, it returns a `rgb(r, g, b)` string.
 *
 * @param {RGBColor} rgb An object containing the RGBA values.
 * @returns {string} A CSS color string.
 *
 * @example
 * ```ts
 * rgbToCssString({ r: 255, g: 0, b: 128 }); // "rgb(255, 0, 128)"
 * rgbToCssString({ r: 255, g: 0, b: 128, a: 0.5 }); // "rgba(255, 0, 128, 0.5)"
 * ```
 */
export function rgbToCssString(rgb: RGBColor): string {
  const { r, g, b, a } = rgb;
  if (typeof a !== "number") {
    return `rgb(${r}, ${g}, ${b})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}
