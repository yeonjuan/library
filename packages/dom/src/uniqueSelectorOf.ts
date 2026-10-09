/**
 * Generate the shortest unique querySelector string that identifies the given element.
 * Priority: id > unique class > path with nth-of-type
 * @param {HTMLElement} element - The HTML element to generate a query selector for.
 * @returns {string | null} - A unique query selector string that can be used with document.querySelector.
 * @example
 * ```
 * import { uniqueSelectorOf } from "@library/dom";
 *
 * const el = document.getElementById('myId');
 * uniqueSelectorOf(el); // "#myId"
 *
 * const el2 = document.querySelector('.unique-class');
 * uniqueSelectorOf(el2); // ".unique-class"
 * ```
 */
export function uniqueSelectorOf(element: HTMLElement): string | null {
  // 1. ID is the shortest and always unique
  if (element.id) {
    return `#${element.id}`;
  }

  // 2. Check for unique class combinations
  if (element.className) {
    const classes = element.className.trim().split(/\s+/).filter(Boolean);

    // Try single classes first
    for (const cls of classes) {
      const selector = `.${cls}`;
      if (document.querySelectorAll(selector).length === 1) {
        return selector;
      }
    }

    // Try class combinations
    if (classes.length > 1) {
      const selector = classes.map((c) => `.${c}`).join("");
      if (document.querySelectorAll(selector).length === 1) {
        return selector;
      }
    }
  }

  // 3. Build path from root until unique
  const path: string[] = [];
  let current: HTMLElement | null = element;

  while (current && current.nodeType === Node.ELEMENT_NODE) {
    let selector = current.tagName.toLowerCase();

    // If parent exists, add nth-of-type
    if (current.parentElement) {
      const siblings = Array.from(current.parentElement.children).filter(
        (el) => el.tagName === current!.tagName,
      );

      if (siblings.length > 1) {
        const index = siblings.indexOf(current) + 1;
        selector += `:nth-of-type(${index})`;
      }
    }

    path.unshift(selector);

    // Check if current path is unique
    const currentPath = path.join(" > ");
    if (document.querySelectorAll(currentPath).length === 1) {
      return currentPath;
    }

    // Move to parent, but stop at elements with ID
    current = current.parentElement;
    if (current?.id) {
      path.unshift(`#${current.id}`);
      return path.join(" > ");
    }
  }
  return null;
}
