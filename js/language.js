import { ALT_EN, META, TEXT_EN } from './translations.js';

const STORAGE_KEY = 'portfolio-lang';

// Text without a translation (name, technology, number) shows the same in both languages.
export function translateText(original) {
  const text = original.trim();
  // The line break of the HTML is not part of the key.
  const translation = TEXT_EN[text.replace(/\s+/g, ' ')];

  return translation ? original.replace(text, () => translation) : original;
}

function textNodes(document) {
  const walker = document.createTreeWalker(document.body, document.defaultView.NodeFilter.SHOW_TEXT);
  const nodes = [];

  while (walker.nextNode()) nodes.push(walker.currentNode);

  return nodes;
}

function applyMeta(document, language) {
  const { htmlLang, title, description, ogTitle } = META[language];

  document.documentElement.lang = htmlLang;
  document.title = title;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = ogTitle;
}

function markActiveButton(document, language) {
  document.querySelectorAll('.lang-btn').forEach(button => {
    const active = button.dataset.lang === language;

    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

// Portuguese is the HTML itself: keeps the original of each text and goes back to it when leaving English.
export function createTranslator(document) {
  const texts = textNodes(document).map(node => ({ node, original: node.nodeValue }));
  const images = [...document.querySelectorAll('img[alt]')].map(image => ({ image, original: image.alt }));

  return language => {
    const english = language === 'en';

    texts.forEach(({ node, original }) => {
      node.nodeValue = english ? translateText(original) : original;
    });
    images.forEach(({ image, original }) => {
      image.alt = (english && ALT_EN[original]) || original;
    });
    applyMeta(document, language);
    markActiveButton(document, language);
  };
}

const supported = language => (Object.hasOwn(META, language) ? language : null);

// The browser may block localStorage: the page works the same, it just does not remember the choice.
function readSavedLanguage(window) {
  try {
    return supported(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

// A link with ?lang=en wins, then the choice of a previous visit, then the language of the browser.
function initialLanguage(window) {
  const fromLink = supported(new URLSearchParams(window.location.search).get('lang'));
  const fromBrowser = /^pt\b/i.test(window.navigator.language) ? 'pt' : 'en';

  return fromLink ?? readSavedLanguage(window) ?? fromBrowser;
}

function saveLanguage(window, language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Without storage there is nothing to do.
  }
}

export function startLanguageSwitch(window) {
  const { document } = window;
  const translate = createTranslator(document);
  const choose = language => {
    translate(language);
    saveLanguage(window, language);
  };

  document.querySelectorAll('.lang-btn').forEach(button => {
    button.addEventListener('click', () => choose(button.dataset.lang));
  });

  // Only a click is a choice: what came from the link or the browser is not saved.
  translate(initialLanguage(window));
}
