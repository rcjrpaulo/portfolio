# Architecture

The Portuguese HTML is the content. JavaScript only improves it: it calculates numbers, switches the language and animates the
scroll.

```
index.html ── js/main.js ── js/app.js ─┬─ experience.js   year and years of experience
                                       ├─ language.js ── translations.js
                                       └─ reveal.js
```

## Rules

- **Each module receives the `window` or the `document` from outside.** Only `main.js` uses the global one. That is what lets the
  test open the real page in another window.
- **The order in `app.js` matters:** the numbers go in before the language, because the translator keeps the original text of each
  node at the moment it starts.
- **Which language opens:** `?lang=en` or `?lang=pt` in the address, then the choice saved by a click, then the browser language.
- **`language.js` does not know the texts**, only the mechanism. The texts are in `translations.js`.
- **A new module** gets a `modulepreload` line in `index.html`. Without it the browser only discovers the file after reading
  the one that imports it. A test checks this.

## How the translation works

1. `createTranslator` keeps each text node and each `alt` with the original value.
2. In English, it looks up the text, without extra spaces, in `TEXT_EN`. Not found? It stays as it is.
3. In Portuguese, it puts back the original it kept. That is why the way back is exact.

A paragraph with a `<span>` in the middle is made of several nodes, and each piece is a key.

## Appearance

One style sheet, in the order of the page. Colors and radius are variables on `:root`. The layout changes at 640px and 720px. The
theme is always dark. The sections with `.reveal` start invisible and show up through the `in` class, set by `reveal.js`:
**without JavaScript they do not show up**.

## Decisions

- **No bundler.** There are six small files and Pages serves them over HTTP/2. A build would bring maintenance with no visible
  gain.
- **A dictionary instead of two pages.** The text lives in a single place, but search engines only index the Portuguese one.

## References

- [Preload modules](https://web.dev/articles/modulepreload), web.dev: flat list with every module
- [Headings and sections](https://web.dev/learn/html/headings-and-sections), web.dev: one `main` per page
- [More HTML](https://web.dev/learn/accessibility/more-html), web.dev: language of the page and of the parts in another language
- [Test runner](https://nodejs.org/docs/latest-v22.x/api/test.html), Node.js
- [Usage](https://html-validate.org/usage/index.html), html-validate: preset to live alongside Prettier
