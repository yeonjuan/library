import { isNewLineCharCode } from "./isNewLineCharCode";

describe("isNewLineCharCode", () => {
  test.each([
    ["\n", 10],
    ["\r", 13],
    ["line separator", 0x2028],
    ["paragraph separator", 0x2029],
  ])("isNewLineCharCode(%s) === true", (_label, code) => {
    expect(isNewLineCharCode(code)).toBe(true);
  });

  test.each([
    ["a", "a".charCodeAt(0)],
    ["space", " ".charCodeAt(0)],
    ["tab", "\t".charCodeAt(0)],
    ["0", 0],
  ])("isNewLineCharCode(%s) === false", (_label, code) => {
    expect(isNewLineCharCode(code)).toBe(false);
  });
});
