/**
 * Check whether a character code represents a line terminator.
 *
 * Matches line feed (`\n`), carriage return (`\r`), line separator (U+2028)
 * and paragraph separator (U+2029).
 * @param {number} code - The character code to test, e.g. from `String.prototype.charCodeAt`.
 * @returns {boolean} - `true` if the code is a line terminator, otherwise `false`.
 * @example
 * ```
 * import { isNewLineCharCode } from "@library/string";
 *
 * isNewLineCharCode("\n".charCodeAt(0)); // true
 * isNewLineCharCode("\r".charCodeAt(0)); // true
 * isNewLineCharCode(0x2028); // true
 * isNewLineCharCode(0x2029); // true
 * isNewLineCharCode("a".charCodeAt(0)); // false
 * ```
 */
export function isNewLineCharCode(code: number): boolean {
  return code === 10 || code === 13 || code === 0x2028 || code === 0x2029;
}
