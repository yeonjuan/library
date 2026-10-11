// "#" followed by 3, 4, 6 or 8 hexadecimal digits (#rgb, #rgba, #rrggbb, #rrggbbaa).
const CSS_HEX_PATTERN = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

/**
 * Check whether a string is a valid CSS hexadecimal color.
 *
 * Accepts the `#rgb`, `#rgba`, `#rrggbb` and `#rrggbbaa` forms. The leading
 * `#` is required, hex digits are case-insensitive and surrounding whitespace
 * is ignored.
 * @param {string} value - The string to test.
 * @returns {boolean} - `true` if the string is a CSS hex color, otherwise `false`.
 * @example
 * ```
 * import { isCssHexString } from "@library/color";
 *
 * isCssHexString("#f00"); // true
 * isCssHexString("#f00a"); // true
 * isCssHexString("#FF6347"); // true
 * isCssHexString("#ff634780"); // true
 * isCssHexString("ff6347"); // false
 * isCssHexString("#ff634"); // false
 * ```
 */
export function isCssHexString(value: string): boolean {
  return CSS_HEX_PATTERN.test(value.trim());
}
