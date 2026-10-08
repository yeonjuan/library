import { HSLColor, RGBColor } from "./types";

/**
 * Convert an RGB or RGBA color object to its corresponding HSL representation.
 *
 * @param {RGBColor} rgb An object containing the RGBA values (0-255 for r/g/b, 0-1 for a).
 * @returns {HSLColor} An object with hue in degrees (0-360) and saturation/lightness in percent (0-100).
 *   The alpha value is carried over when present.
 *
 * @example
 * ```ts
 * rgbToHsl({ r: 255, g: 0, b: 0 }); // { h: 0, s: 100, l: 50 }
 * rgbToHsl({ r: 0, g: 255, b: 0, a: 0.5 }); // { h: 120, s: 100, l: 50, a: 0.5 }
 * rgbToHsl({ r: 128, g: 128, b: 128 }); // { h: 0, s: 0, l: 50 }
 * ```
 */
export function rgbToHsl(rgb: RGBColor): HSLColor {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;

  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);

    if (max === r) {
      h = (g - b) / delta + (g < b ? 6 : 0);
    } else if (max === g) {
      h = (b - r) / delta + 2;
    } else {
      h = (r - g) / delta + 4;
    }
    h *= 60;
  }

  const hsl: HSLColor = {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
  if (typeof rgb.a === "number") {
    hsl.a = rgb.a;
  }
  return hsl;
}
