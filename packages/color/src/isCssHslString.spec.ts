import { isCssHslString } from "./isCssHslString";

describe("isCssHslString", () => {
  test.each([
    // legacy syntax
    "hsl(120, 100%, 50%)",
    "hsl(120,100%,50%)",
    "hsl( 120 , 100% , 50% )",
    "hsla(120, 100%, 50%, 0.5)",
    "hsla(120, 100%, 50%, .5)",
    "hsla(120, 100%, 50%, 50%)",
    "hsl(120, 100%, 50%, 0.5)",
    "hsla(120, 100%, 50%)",
    "hsl(120deg, 100%, 50%)",
    "hsl(133.33grad, 100%, 50%)",
    "hsl(2.094rad, 100%, 50%)",
    "hsl(0.333turn, 100%, 50%)",
    "hsl(-120, 150%, -5%)",
    "hsl(1e2, 2.5E1%, +3%)",
    // modern syntax
    "hsl(120 100% 50%)",
    "hsl(120 100% 50% / 0.5)",
    "hsl(120 100% 50% / 50%)",
    "hsl(120 100% 50%/0.5)",
    "hsla(120 100% 50% / 1)",
    "hsl(120deg 100% 50%)",
    "hsl(0.5turn 100 50)",
    "hsl(120 100 50%)",
    "hsl(none none none)",
    "hsl(120 100% 50% / none)",
    // case and whitespace
    "HSL(120, 100%, 50%)",
    "HsLa(120, 100%, 50%, 1)",
    "hsl(120DEG 100% 50%)",
    "  hsl(120, 100%, 50%)  ",
  ])('isCssHslString("%s") === true', (value) => {
    expect(isCssHslString(value)).toBe(true);
  });

  test.each([
    "",
    "hsl",
    "hsl()",
    "hsl(120, 100%)",
    "hsl(120, 100%, 50%, 0.5, 1)",
    "hsl(120, 100%, 50%",
    "hsl 120, 100%, 50%)",
    "hsl(120, 100%, 50%))",
    "hsl(120 100%, 50%)",
    "hsl(120, 100% 50%)",
    "hsl(120, 100, 50)",
    "hsl(120, 100%, 50)",
    "hsl(120%, 100%, 50%)",
    "hsl(120, 100%, 50% / 0.5)",
    "hsl(120 100% 50% 0.5)",
    "hsl(120 100% 50% /)",
    "hsl(120px, 100%, 50%)",
    "hsl(deg, 100%, 50%)",
    "hsl(a, b%, c%)",
    "hsl(120, 100%, 50%)x",
    "hsl(120, 100%, 50%);",
    "hsl(none, none, none)",
    "hsll(120, 100%, 50%)",
    "rgb(0, 255, 0)",
    "#00ff00",
    "green",
  ])('isCssHslString("%s") === false', (value) => {
    expect(isCssHslString(value)).toBe(false);
  });
});
