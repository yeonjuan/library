import { RGBColor } from "./types";

const hex = (num: number) => {
  const hex = num.toString(16);
  return hex.length === 1 ? `0${hex}` : hex;
};

export function rgbToHex({ r, g, b, a }: RGBColor): string {
  let ret = `#${hex(r)}${hex(g)}${hex(b)}`;
  if (typeof a === "number" && a >= 0 && a <= 1) {
    ret += hex(parseInt((255 * a).toFixed(0)));
  }
  return ret;
}
