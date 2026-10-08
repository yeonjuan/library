import { HSLColor, RGBColor } from "./types";

/**
 * Convert an HSL or HSLA color object to its corresponding RGB representation.
 *
 * @param {HSLColor} hsl An object with hue in degrees (any value, wrapped into 0-360),
 *   saturation/lightness in percent (0-100) and an optional alpha (0-1).
 * @returns {RGBColor} An object containing the RGB values (0-255). The alpha value is carried over when present.
 *
 * @example
 * ```ts
 * hslToRgb({ h: 0, s: 100, l: 50 }); // { r: 255, g: 0, b: 0 }
 * hslToRgb({ h: 120, s: 100, l: 50, a: 0.5 }); // { r: 0, g: 255, b: 0, a: 0.5 }
 * hslToRgb({ h: 0, s: 0, l: 50 }); // { r: 128, g: 128, b: 128 }
 * ```
 */
export function hslToRgb(hsl: HSLColor): RGBColor {
  const h = ((hsl.h % 360) + 360) % 360;
  const s = hsl.s / 100;
  const l = hsl.l / 100;
  const a = s * Math.min(l, 1 - l);

  // https://www.w3.org/TR/css-color-4/#hsl-to-rgb
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    return Math.round((l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255);
  };

  const rgb: RGBColor = { r: channel(0), g: channel(8), b: channel(4) };
  if (typeof hsl.a === "number") {
    rgb.a = hsl.a;
  }
  return rgb;
}
