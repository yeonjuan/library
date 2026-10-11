/** Regex fragments shared by the CSS color syntax checkers. Internal, not exported. */

export const NUMBER = "[+-]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?";
export const PERCENT = `${NUMBER}%`;
export const ALPHA = `(?:${NUMBER}|${PERCENT})`;
export const MODERN_ALPHA = `(?:${ALPHA}|none)`;
export const WS = "\\s*";
export const COMMA = `${WS},${WS}`;

/** Optional "/ alpha" tail of the modern space-separated syntax. */
export const MODERN_ALPHA_TAIL = `(?:${WS}/${WS}${MODERN_ALPHA})?`;

/** Wrap a body in `name(` ... `)` with surrounding whitespace, anchored, case-insensitive. */
export function cssFunctionPattern(name: string, body: string): RegExp {
  return new RegExp(`^${name}\\(${WS}(?:${body})${WS}\\)$`, "i");
}
