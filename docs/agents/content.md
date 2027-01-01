# Content

Everything that shows in Portuguese is in `index.html`. The English is in `js/translations.js`.

| I want to change | Where |
| --- | --- |
| A text | `index.html` and the matching key in `TEXT_EN` |
| The alternative text of an image | `alt` in `index.html` and `ALT_EN` |
| Title or description of the page | `<head>` of `index.html` and `META`, in both languages |
| A project | An `<article class="card">` in `#projetos`, with screenshot, text, tags and links |
| A smaller repository | An `.item` in `.mini` |
| A work experience | A `.job` in `#experiencia` |
| Career start | `CAREER_START` in `js/experience.js` |

- The translation key is the text of the node with normalized spaces, including the punctuation at the start and at the end.
  Changed the Portuguese? The key changes with it.
- A proper name with an accent that is not translated (such as "Código do Zero") goes into the `PROPER_NAMES` list of
  `tests/page.test.js`.
- The `10` inside `.years-experience` is the value for those who open the page without JavaScript. The right one is calculated.
- The project screenshots come from the `main` branch of each repository. If the file changes its name there, the image breaks here.
- Changed the appearance? Update `docs/screenshots/`.
