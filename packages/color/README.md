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

### hexToRgb

Convert a hexadecimal color code to its corresponding RGBA representation.

```ts
import { hexToRgb } from "@library/color";

hexToRgb("#f00"); // { r: 255, g: 0, b: 0, a: 1 }
hexToRgb("#f000"); // { r: 255, g: 0, b: 0, a: 0 }
hexToRgb("#7f11e0"); // { r: 127, g: 17, b: 224, a: 1 }
hexToRgb("#11223344"); // { r: 17, g: 34, b: 51, a: 0.27 }
```
