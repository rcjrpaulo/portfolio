# Portfolio — Paulo Cardoso

[![CI](https://github.com/rcjrpaulo/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/rcjrpaulo/portfolio/actions/workflows/ci.yml)

**Visit: [rcjrpaulo.github.io/portfolio](https://rcjrpaulo.github.io/portfolio/)**

Portfolio page of Paulo Cardoso, Squad Lead & Specialist Software Engineer (AI Engineering · Agentic Workflows · Node.js · TypeScript · React Native · AWS).

It brings together an about section, featured projects with screenshots (Te Entendo, Código do Zero, Currículo Pronto, Quanto Fica, Carteira na Mão, Imprime Aí and Próximo Capítulo), experience, skills and contact.

100% static site (HTML, CSS and JavaScript, with no framework and no build), published on GitHub Pages, in Portuguese and English. The project images come from their own repositories.

## Examples

Screenshots of the live site. Click to open it.

<a href="https://rcjrpaulo.github.io/portfolio/"><img src="docs/screenshots/home.png" alt="Top of the portfolio, with photo, job title and links" width="800"></a>

| Projects | Experience | On a phone |
| --- | --- | --- |
| <a href="https://rcjrpaulo.github.io/portfolio/"><img src="docs/screenshots/projects.png" alt="Projects section with the screenshots of each one" height="300"></a> | <a href="https://rcjrpaulo.github.io/portfolio/"><img src="docs/screenshots/experience.png" alt="Timeline of the career journey" height="300"></a> | <a href="https://rcjrpaulo.github.io/portfolio/"><img src="docs/screenshots/mobile.png" alt="Portfolio open on a phone" height="300"></a> |

## Technical highlights

- **Zero dependencies on the page:** native browser modules, preloaded with `modulepreload`.
- **Portuguese and English without duplicating the page:** the Portuguese HTML is the source, and the English comes in through a dictionary. A test flags text without a translation and leftover translations.
- **Works with the browser storage blocked:** it only stops remembering the chosen language.
- **Validated HTML and tests with a minimum coverage of 99%** on every PR, with the test runner of Node itself.

## Development

It needs Node 22 or newer, only for the tools.

```bash
npm install
npm start              # http://localhost:8000 (modules do not load when opening the file directly)
npm test               # tests; npm run coverage measures the coverage
npm run lint           # ESLint and HTML validation
npm run format:check   # Prettier (format applies it)
```

| Path | What it is |
| --- | --- |
| `index.html` | All the content, in Portuguese |
| `css/portfolio.css` | Appearance |
| `js/` | Language, years of experience and sections that show up on scroll |
| `tests/` | Tests, with the real page in jsdom |

The organization of the code, the rules of the repository and the guides for AI agents are in [AGENTS.md](AGENTS.md).
