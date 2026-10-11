# @library/color

## Installation

**npm**

```console
npm install @library/color
```

**yarn**

```console
yarn add @library/color
```

## API

- [hexToRgb](#hextorgb)
- [rgbToHex](#rgbtohex)
- [rgbToCssString](#rgbtocssstring)
- [rgbToHsl](#rgbtohsl)
- [hslToRgb](#hsltorgb)
- [isCssRgbString](#iscssrgbstring)
- [isCssHslString](#iscsshslstring)
- [isCssHexString](#iscsshexstring)

### hexToRgb

Convert a hexadecimal color code to its corresponding RGBA representation.

```ts
import { hexToRgb } from "@library/color";

hexToRgb("#f00"); // { r: 255, g: 0, b: 0, a: 1 }
hexToRgb("#f000"); // { r: 255, g: 0, b: 0, a: 0 }
hexToRgb("#7f11e0"); // { r: 127, g: 17, b: 224, a: 1 }
hexToRgb("#11223344"); // { r: 17, g: 34, b: 51, a: 0.27 }
```

### rgbToHex

Convert an RGB or RGBA color object to its corresponding hexadecimal color code.

```ts
import { rgbToHex } from "@library/color";

rgbToHex({ r: 255, g: 99, b: 71 }); // "#ff6347"
rgbToHex({ r: 255, g: 99, b: 71, a: 0.5 }); // "#ff634780"
```

### rgbToCssString

Convert an RGB or RGBA color object into a CSS color string.

```ts
import { rgbToCssString } from "@library/color";

rgbToCssString({ r: 255, g: 0, b: 128 }); // "rgb(255, 0, 128)"
rgbToCssString({ r: 255, g: 0, b: 128, a: 0.5 }); // "rgba(255, 0, 128, 0.5)"
```

### rgbToHsl

Convert an RGB or RGBA color object to its corresponding HSL representation. Hue is in degrees (0-360), saturation and lightness in percent (0-100). The alpha value is carried over when present.

```ts
import { rgbToHsl } from "@library/color";

rgbToHsl({ r: 255, g: 0, b: 0 }); // { h: 0, s: 100, l: 50 }
rgbToHsl({ r: 0, g: 255, b: 0, a: 0.5 }); // { h: 120, s: 100, l: 50, a: 0.5 }
rgbToHsl({ r: 128, g: 128, b: 128 }); // { h: 0, s: 0, l: 50 }
```

### hslToRgb

Convert an HSL or HSLA color object to its corresponding RGB representation. Hue is in degrees (any value is wrapped into 0-360), saturation and lightness in percent (0-100). The alpha value is carried over when present.

```ts
import { hslToRgb } from "@library/color";

hslToRgb({ h: 0, s: 100, l: 50 }); // { r: 255, g: 0, b: 0 }
hslToRgb({ h: 120, s: 100, l: 50, a: 0.5 }); // { r: 0, g: 255, b: 0, a: 0.5 }
hslToRgb({ h: 0, s: 0, l: 50 }); // { r: 128, g: 128, b: 128 }
```

### isCssRgbString

Check whether a string is a valid CSS `rgb()` / `rgba()` color. Supports both the legacy comma-separated syntax and the modern space-separated syntax (CSS Color Level 4), including percentage channels, an optional alpha value and the `none` keyword. The function name is case-insensitive and surrounding whitespace is ignored.

```ts
import { isCssRgbString } from "@library/color";

isCssRgbString("rgb(255, 0, 128)"); // true
isCssRgbString("rgba(255, 0, 128, 0.5)"); // true
isCssRgbString("rgb(100% 0% 50% / 50%)"); // true
isCssRgbString("RGB(255 0 128)"); // true
isCssRgbString("#ff0080"); // false
isCssRgbString("rgb(255, 0)"); // false
```

### isCssHslString

Check whether a string is a valid CSS `hsl()` / `hsla()` color. Supports both the legacy comma-separated syntax and the modern space-separated syntax (CSS Color Level 4). The hue may be a unitless number or an angle with a `deg`, `grad`, `rad` or `turn` unit. In the legacy syntax saturation and lightness must be percentages; in the modern syntax they may also be plain numbers, and the `none` keyword is accepted. The function name is case-insensitive and surrounding whitespace is ignored.

```ts
import { isCssHslString } from "@library/color";

isCssHslString("hsl(120, 100%, 50%)"); // true
isCssHslString("hsla(120, 100%, 50%, 0.5)"); // true
isCssHslString("hsl(120deg 100% 50% / 50%)"); // true
isCssHslString("HSL(0.5turn 100 50)"); // true
isCssHslString("hsl(120, 100, 50)"); // false
isCssHslString("rgb(0, 255, 0)"); // false
```

### isCssHexString

Check whether a string is a valid CSS hexadecimal color. Accepts the `#rgb`, `#rgba`, `#rrggbb` and `#rrggbbaa` forms. The leading `#` is required, hex digits are case-insensitive and surrounding whitespace is ignored.

```ts
import { isCssHexString } from "@library/color";

isCssHexString("#f00"); // true
isCssHexString("#f00a"); // true
isCssHexString("#FF6347"); // true
isCssHexString("#ff634780"); // true
isCssHexString("ff6347"); // false
isCssHexString("#ff634"); // false
```
