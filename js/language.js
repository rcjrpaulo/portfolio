import { ALT_EN, META, TEXT_EN } from './translations.js';

const STORAGE_KEY = 'portfolio-lang';

// Texto sem tradução (nome, tecnologia, número) aparece igual nos dois idiomas.
export function translateText(original) {
  const text = original.trim();
  // A quebra de linha do HTML não faz parte da chave.
  const translation = TEXT_EN[text.replace(/\s+/g, ' ')];

  return translation ? original.replace(text, () => translation) : original;
}

function translatableTextNodes(document) {
  const { SHOW_TEXT, FILTER_ACCEPT, FILTER_REJECT } = document.defaultView.NodeFilter;
  const walker = document.createTreeWalker(document.body, SHOW_TEXT, node =>
    node.nodeValue.trim() && !node.parentElement.closest('script, style, .lang-switch') ? FILTER_ACCEPT : FILTER_REJECT
  );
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

// O português é o próprio HTML: guarda o original de cada texto e volta a ele ao sair do inglês.
export function createTranslator(document) {
  const texts = translatableTextNodes(document).map(node => ({ node, original: node.nodeValue }));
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

// O navegador pode bloquear o localStorage: a página funciona igual, só não lembra a escolha.
function readSavedLanguage(window) {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

function saveLanguage(window, language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Sem armazenamento não há o que fazer.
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

  choose(readSavedLanguage(window));
}
