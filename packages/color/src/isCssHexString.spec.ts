import { isCssHexString } from "./isCssHexString";

describe("isCssHexString", () => {
  test.each([
    "#000",
    "#f00",
    "#F00",
    "#f00a",
    "#ffffff",
    "#FF6347",
    "#7f11E0",
    "#ff634780",
    "#00000000",
    "#AbCdEf",
    "  #f00  ",
  ])('isCssHexString("%s") === true', (value) => {
    expect(isCssHexString(value)).toBe(true);
  });

  test.each([
    "",
    "#",
    "f00",
    "ff6347",
    "#f",
    "#ff",
    "#ff634",
    "#ff63478",
    "#ff6347800",
    "#ggg",
    "#ff634g",
    "##f00",
    "#f00;",
    "#f0 0",
    "# f00",
    "0xff6347",
    "rgb(255, 0, 0)",
    "red",
  ])('isCssHexString("%s") === false', (value) => {
    expect(isCssHexString(value)).toBe(false);
  });
});
