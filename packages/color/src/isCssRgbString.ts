import {
  ALPHA,
  COMMA,
  MODERN_ALPHA_TAIL,
  NUMBER,
  PERCENT,
  cssFunctionPattern,
} from "./cssSyntax.js";

// Legacy syntax: comma separated, channels are all numbers or all percentages.
const LEGACY_CHANNELS = `(?:${NUMBER}${COMMA}${NUMBER}${COMMA}${NUMBER}|${PERCENT}${COMMA}${PERCENT}${COMMA}${PERCENT})`;
const LEGACY = `${LEGACY_CHANNELS}(?:${COMMA}${ALPHA})?`;

// Modern syntax (CSS Color Level 4): space separated, optional "/ alpha", "none" allowed.
const MODERN_CHANNEL = `(?:${NUMBER}|${PERCENT}|none)`;
const MODERN = `${MODERN_CHANNEL}\\s+${MODERN_CHANNEL}\\s+${MODERN_CHANNEL}${MODERN_ALPHA_TAIL}`;

const CSS_RGB_PATTERN = cssFunctionPattern("rgba?", `${LEGACY}|${MODERN}`);

/**
 * Check whether a string is a valid CSS `rgb()` / `rgba()` color.
 *
 * Supports both the legacy comma-separated syntax and the modern
 * space-separated syntax (CSS Color Level 4), including percentage channels,
 * an optional alpha value and the `none` keyword. The function name is
 * case-insensitive and surrounding whitespace is ignored. Out-of-range values
 * are accepted because CSS clamps them rather than rejecting them.
 * @param {string} value - The string to test.
 * @returns {boolean} - `true` if the string is a CSS rgb(a) color, otherwise `false`.
 * @example
 * ```
 * import { isCssRgbString } from "@library/color";
 *
 * isCssRgbString("rgb(255, 0, 128)"); // true
 * isCssRgbString("rgba(255, 0, 128, 0.5)"); // true
 * isCssRgbString("rgb(100% 0% 50% / 50%)"); // true
 * isCssRgbString("RGB(255 0 128)"); // true
 * isCssRgbString("#ff0080"); // false
 * isCssRgbString("rgb(255, 0)"); // false
 * ```
 */
export function isCssRgbString(value: string): boolean {
  return CSS_RGB_PATTERN.test(value.trim());
}
