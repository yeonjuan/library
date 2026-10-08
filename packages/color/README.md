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
