# Portfolio — guide for agents

Presentation page of Paulo Cardoso, in Portuguese and English: https://rcjrpaulo.github.io/portfolio/. Plain HTML, CSS and
JavaScript, with no framework and no build.

| File | When to read |
| --- | --- |
| `docs/agents/architecture.md` | Before changing CSS or JavaScript |
| `docs/agents/content.md` | Before changing any text, project or date |
| `docs/agents/testing.md` | Before writing or changing a test |
| `docs/agents/skills/` | Guides to plan, implement, review, test and simplify |

## Language

Code, comments, tests, documentation and commits are in English. Text that the visitor reads on the page stays in Portuguese in
`index.html`, with the English version in `js/translations.js`. The section anchors (`#sobre`, `#projetos`, `#experiencia`,
`#contato`) are public addresses and stay as they are.

## Absolute constraints

- **Do not add personal data.** Phone number, email, address, new photo or work information only at the explicit request of the
  owner. Repository and page are public.
- **Do not make up content.** Job title, date, number and project come from the owner.
- **No build and no dependency on the page.** What is in `package.json` is only tooling.
- **A change of appearance or text is a decision of the owner.** A refactor does not change a single pixel.
- **Every new text has both languages** (`js/translations.js`). The test complains otherwise.
- **`portfolio-lang` is the `localStorage` key**: changing the name erases the choice of those who have already visited.

## Stack

HTML, CSS and native browser modules. Tools: `node:test`, jsdom, c8, html-validate, ESLint, Prettier and Husky.

## Folder structure

```
index.html           content in Portuguese
css/portfolio.css    appearance; colors and radius in variables on :root
js/main.js           entry point: calls app.js with the browser window
js/app.js            start order
js/language.js       language switch
js/translations.js   English dictionary and <head> texts
js/experience.js     years of experience and footer year
js/reveal.js         sections that show up on scroll
tests/               tests; support.js opens the page in jsdom
img/social-card.png  preview shown when the link is shared
img/projects/        project screenshots shown on the page
docs/screenshots/    README screenshots
```

## Commands

| Command | What it does |
| --- | --- |
| `npm start` | Serves at http://localhost:8000. Opening the file directly does not load the modules |
| `npm run lint` / `npm run lint:fix` | ESLint and, only in `lint`, html-validate |
| `npm run format:check` / `npm run format` | Prettier |
| `npm test` | Tests |
| `npm run coverage` | Tests with a minimum coverage of 99% |

## Lint, formatting and hooks

- ESLint limits: 400 lines per file, 80 per function, complexity 15. In `js/`, `console` is an error.
- Prettier breaks lines in the middle of the HTML text. The translation already ignores that.
- Husky: `commit-msg` requires Conventional Commits, `pre-commit` runs lint-staged, `pre-push` runs lint and coverage.

## Git and publishing

- Main branch: `main`. **A merge into `main` publishes the site**, with or without a green CI: check before.
- Commits in English, in the format `type: description`.
- Pages runs the files through Jekyll: do not use double curly braces in a Markdown file.

## Security

- A link with `target="_blank"` carries `rel="noopener"`.
- Text enters the DOM through `nodeValue`, `textContent` or an attribute. Do not use `innerHTML`.
- No analytics, cookie or data submission. The photo comes from GitHub; the project screenshots are in `img/projects/`.

## Definition of Done

- [ ] `npm run lint`, `npm run format:check` and `npm run coverage` pass
- [ ] The page was opened at 390x844 and 1280x900, in both languages, with no new error in the console
- [ ] Refactor? Screenshots before and after are the same
- [ ] New content? It is in both languages and was requested by the owner
