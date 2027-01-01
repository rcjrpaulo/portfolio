import fs from 'node:fs';
import { JSDOM } from 'jsdom';

const HTML = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

export const textOf = element => element.textContent.replace(/\s+/g, ' ').trim();

// The real page in a new window. jsdom has no IntersectionObserver: this one keeps what is observed and lets the
// test say what showed up on the screen.
export function openPage({ savedLanguage, browserLanguage = 'pt-BR', query = '' } = {}) {
  const { window } = new JSDOM(HTML, { url: `http://localhost/${query}` });
  const scroll = { options: null, observed: new Set() };

  window.IntersectionObserver = class {
    constructor(notify, options) {
      scroll.options = options;
      scroll.show = (target, isIntersecting = true) => notify([{ target, isIntersecting }]);
    }

    observe(element) {
      scroll.observed.add(element);
    }

    unobserve(element) {
      scroll.observed.delete(element);
    }
  };

  Object.defineProperty(window.navigator, 'language', { value: browserLanguage });

  if (savedLanguage) window.localStorage.setItem('portfolio-lang', savedLanguage);

  return { window, document: window.document, scroll };
}

export function blockLocalStorage(window) {
  Object.defineProperty(window, 'localStorage', {
    get() {
      throw new window.DOMException('blocked', 'SecurityError');
    },
  });
}
