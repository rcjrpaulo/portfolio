# Tests

`npm test` uses the Node test runner. `npm run coverage` measures `js/` with c8 and requires 99% in lines, functions, branches and
statements (`c8` field of `package.json`).

| File | What it protects |
| --- | --- |
| `tests/experience.test.js` | Month in which one more year is completed, turn of the year |
| `tests/language.test.js` | Translation, exact return to Portuguese, remembered choice, `?lang=` link, browser language, blocked storage |
| `tests/reveal.test.js` | A section shows up once, only when it enters the screen |
| `tests/page.test.js` | Assembled page and content: missing or leftover translation, internal links, `modulepreload` |

## Conventions

- `openPage()` (`tests/support.js`) loads the real `index.html` in a new jsdom window, with a simulated
  `IntersectionObserver`. `scroll.show(element)` says that it entered the screen.
- A fixed date always goes through the `now` parameter. Do not replace the global clock.
- `textOf(element)` reads the text without the line breaks of the HTML.
- The titles are in English and state the behavior. The text of the page is checked as the visitor reads it.

jsdom does not calculate layout. Appearance is checked in the browser, with screenshots before and after.
