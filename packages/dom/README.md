# @library/dom

## Installation

**npm**

```console
npm install @library/dom
```

**yarn**

```console
yarn add @library/dom
```

## API

- [uniqueSelectorOf](#uniqueselectorof)

### uniqueSelectorOf

Generate the shortest unique querySelector string that identifies the given element.
Priority: id > unique class > path with nth-of-type

```ts
import { uniqueSelectorOf } from "@library/dom";

// ID selector (highest priority)
const el = document.getElementById("myId");
uniqueSelectorOf(el); // "#myId"

// Unique class selector
const el2 = document.querySelector(".unique-class");
uniqueSelectorOf(el2); // ".unique-class"

// Complex nested structure
document.body.innerHTML = `
  <div id="container">
    <div class="row">
      <span>A</span>
      <span>B</span>
    </div>
    <div class="row">
      <span>C</span>
      <span>D</span>
    </div>
  </div>
`;

const spanB = document.querySelectorAll("span")[1];
uniqueSelectorOf(spanB); // "#container > div:nth-of-type(1) > span:nth-of-type(2)"

const spanC = document.querySelectorAll("span")[2];
uniqueSelectorOf(spanC); // "#container > div:nth-of-type(2) > span:nth-of-type(1)"

// Detached element (not in document)
const detachedElement = document.createElement("div");
uniqueSelectorOf(detachedElement); // null
```
