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
