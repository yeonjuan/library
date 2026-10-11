import { isCssRgbString } from "./isCssRgbString";

describe("isCssRgbString", () => {
  test.each([
    // legacy syntax
    "rgb(255, 0, 128)",
    "rgb(255,0,128)",
    "rgb( 255 , 0 , 128 )",
    "rgba(255, 0, 128, 0.5)",
    "rgba(255, 0, 128, .5)",
    "rgba(255, 0, 128, 50%)",
    "rgb(255, 0, 128, 0.5)",
    "rgba(255, 0, 128)",
    "rgb(100%, 0%, 50%)",
    "rgba(100%, 0%, 50%, 0.5)",
    "rgb(300, -1, 1.5)",
    "rgb(1e2, 2.5E1, +3)",
    // modern syntax
    "rgb(255 0 128)",
    "rgb(255 0 128 / 0.5)",
    "rgb(255 0 128 / 50%)",
    "rgb(255 0 128/0.5)",
    "rgba(255 0 128 / 1)",
    "rgb(100% 0% 50%)",
    "rgb(100% 0 50%)",
    "rgb(none none none)",
    "rgb(255 0 128 / none)",
    // case and whitespace
    "RGB(255, 0, 128)",
    "RgBa(255, 0, 128, 1)",
    "  rgb(255, 0, 128)  ",
  ])('isCssRgbString("%s") === true', (value) => {
    expect(isCssRgbString(value)).toBe(true);
  });

  test.each([
    "",
    "rgb",
    "rgb()",
    "rgb(255, 0)",
    "rgb(255, 0, 128, 0.5, 1)",
    "rgb(255, 0, 128",
    "rgb 255, 0, 128)",
    "rgb(255, 0, 128))",
    "rgb(255 0, 128)",
    "rgb(255, 0 128)",
    "rgb(100%, 0, 50%)",
    "rgb(255, 0, 128 / 0.5)",
    "rgb(255 0 128 0.5)",
    "rgb(255 0 128 /)",
    "rgb(a, b, c)",
    "rgb(255., 0, 128)x",
    "rgb(255, 0, 128);",
    "rgb(none, none, none)",
    "rgbb(255, 0, 128)",
    "hsl(0, 100%, 50%)",
    "#ff0080",
    "red",
  ])('isCssRgbString("%s") === false', (value) => {
    expect(isCssRgbString(value)).toBe(false);
  });
});
