# @library/react

## Installation

**npm**

```console
npm install @library/react
```

**yarn**

```console
yarn add @library/react
```

`react` (>=18) is a peer dependency and must be installed in your project.

## API

- [useBoolean](#useboolean)
- [useDisclosure](#usedisclosure)
- [useScrollReached](#usescrollreached)

### useBoolean

Primitive boolean flag with stable action callbacks.

```ts
import { useBoolean } from "@library/react";

const { value, setTrue, setFalse, toggle, setValue } = useBoolean(false);

setTrue(); // value becomes true
setFalse(); // value becomes false
toggle(); // value flips
setValue(true); // value set explicitly
```

### useDisclosure

Open/close state for dialogs, popovers, menus, expandable sections.

```ts
import { useDisclosure } from "@library/react";

const { isOpen, open, close, toggle, setOpen } = useDisclosure(false);

open(); // isOpen becomes true
close(); // isOpen becomes false
toggle(); // isOpen flips
setOpen(true); // isOpen set explicitly
```

### useScrollReached

Tracks whether a scrollable element has been scrolled to each of its edges. Re-measures on `scroll`, when the element or any of its direct children resizes (via `ResizeObserver`), and when direct children are added or removed (via `MutationObserver`), so content loaded later is accounted for without a scroll. `threshold` is the pixel tolerance for treating an edge as reached (default `1`).

```tsx
import { useScrollReached } from "@library/react";

const { ref, isAtBottom } = useScrollReached<HTMLDivElement>({ threshold: 8 });

<div ref={ref} style={{ overflow: "auto", height: 300 }}>
  {items}
  {isAtBottom && <LoadMore />}
</div>;
```
