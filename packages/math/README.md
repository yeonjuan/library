# @library/math

## Installation

**npm**

```console
npm install @library/math
```

**yarn**

```console
yarn add @library/math
```

## API

- [clamp](#clamp)

### clamp

Clamp a number between a lower and upper bound.

```ts
import { clamp } from "@library/math";

clamp(5, 0, 10); // 5
clamp(-5, 0, 10); // 0
clamp(15, 0, 10); // 10
```
