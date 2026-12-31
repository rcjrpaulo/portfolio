import { showCurrentYear, showYearsOfExperience } from './experience.js';
import { startLanguageSwitch } from './language.js';
import { revealOnScroll } from './reveal.js';

export function startPortfolio(window, now = new Date()) {
  const { document } = window;

  showCurrentYear(document, now);
  showYearsOfExperience(document, now);
  startLanguageSwitch(window);
  revealOnScroll(window);
}
