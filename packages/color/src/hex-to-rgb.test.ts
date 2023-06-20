import { hexToRgb } from "./hex-to-rgb";

describe("hexToRgb", () => {
  test.each([
    ["000", { r: 0, g: 0, b: 0, a: 1 }],
    ["#000", { r: 0, g: 0, b: 0, a: 1 }],
    ["#0000", { r: 0, g: 0, b: 0, a: 0 }],
    ["#000000", { r: 0, g: 0, b: 0, a: 1 }],
    ["#00000000", { r: 0, g: 0, b: 0, a: 0 }],
    ["#fff", { r: 255, g: 255, b: 255, a: 1 }],
    ["#ffff", { r: 255, g: 255, b: 255, a: 1 }],
    ["#ffffff", { r: 255, g: 255, b: 255, a: 1 }],
    ["#ffffffff", { r: 255, g: 255, b: 255, a: 1 }],
    ["#f00", { r: 255, g: 0, b: 0, a: 1 }],
    ["#7f11e0", { r: 127, g: 17, b: 224, a: 1 }],
    ["#11223344", { r: 17, g: 34, b: 51, a: 0.27 }],
  ])('hexToRgba("%s")', (hex, rgba) => {
    expect(hexToRgb(hex)).toMatchObject(rgba);
  });
});
