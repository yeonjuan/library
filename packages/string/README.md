# @library/string

## Installation

**npm**

```console
npm install @library/string
```

**yarn**

```console
yarn add @library/string
```

## API

- [isNewLineCharCode](#isnewlinecharcode)

### isNewLineCharCode

Check whether a character code represents a line terminator. Matches line feed (`\n`), carriage return (`\r`), line separator (U+2028) and paragraph separator (U+2029).

```ts
import { isNewLineCharCode } from "@library/string";

isNewLineCharCode("\n".charCodeAt(0)); // true
isNewLineCharCode("\r".charCodeAt(0)); // true
isNewLineCharCode(0x2028); // true
isNewLineCharCode(0x2029); // true
isNewLineCharCode("a".charCodeAt(0)); // false
```
