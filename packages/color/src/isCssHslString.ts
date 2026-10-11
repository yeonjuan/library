import {
  ALPHA,
  COMMA,
  MODERN_ALPHA_TAIL,
  NUMBER,
  PERCENT,
  cssFunctionPattern,
} from "./cssSyntax.js";

// Hue: a unitless number or an angle (deg, grad, rad, turn).
const HUE = `${NUMBER}(?:deg|grad|rad|turn)?`;

// Legacy syntax: comma separated, saturation and lightness must be percentages.
const LEGACY = `${HUE}${COMMA}${PERCENT}${COMMA}${PERCENT}(?:${COMMA}${ALPHA})?`;

// Modern syntax (CSS Color Level 4): space separated, saturation and lightness
// may be percentages or numbers, optional "/ alpha", "none" allowed.
const MODERN_HUE = `(?:${HUE}|none)`;
const MODERN_CHANNEL = `(?:${PERCENT}|${NUMBER}|none)`;
const MODERN = `${MODERN_HUE}\\s+${MODERN_CHANNEL}\\s+${MODERN_CHANNEL}${MODERN_ALPHA_TAIL}`;

const CSS_HSL_PATTERN = cssFunctionPattern("hsla?", `${LEGACY}|${MODERN}`);

/**
 * Check whether a string is a valid CSS `hsl()` / `hsla()` color.
 *
 * Supports both the legacy comma-separated syntax and the modern
 * space-separated syntax (CSS Color Level 4). The hue may be a unitless number
 * or an angle with a `deg`, `grad`, `rad` or `turn` unit. In the legacy syntax
 * saturation and lightness must be percentages; in the modern syntax they may
 * also be plain numbers, and the `none` keyword is accepted. The function name
 * is case-insensitive and surrounding whitespace is ignored. Out-of-range
 * values are accepted because CSS clamps them rather than rejecting them.
 * @param {string} value - The string to test.
 * @returns {boolean} - `true` if the string is a CSS hsl(a) color, otherwise `false`.
 * @example
 * ```
 * import { isCssHslString } from "@library/color";
 *
 * isCssHslString("hsl(120, 100%, 50%)"); // true
 * isCssHslString("hsla(120, 100%, 50%, 0.5)"); // true
 * isCssHslString("hsl(120deg 100% 50% / 50%)"); // true
 * isCssHslString("HSL(0.5turn 100 50)"); // true
 * isCssHslString("hsl(120, 100, 50)"); // false
 * isCssHslString("rgb(0, 255, 0)"); // false
 * ```
 */
export function isCssHslString(value: string): boolean {
  return CSS_HSL_PATTERN.test(value.trim());
}
