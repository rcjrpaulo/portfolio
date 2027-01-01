import assert from 'node:assert/strict';
import fs from 'node:fs';
import { describe, it } from 'node:test';
import { startPortfolio } from '../js/app.js';
import { ALT_EN, META, TEXT_EN } from '../js/translations.js';
import { openPage, textOf } from './support.js';

// Proper names that stay in Portuguese in the English version too.
const PROPER_NAMES = ['Código do Zero', 'Currículo Pronto', 'Carteira na Mão', 'Imprime Aí', 'Próximo Capítulo'];

function pageTexts({ window, document }) {
  const walker = document.createTreeWalker(document.body, window.NodeFilter.SHOW_TEXT);
  const texts = [];

  while (walker.nextNode()) {
    const content = textOf(walker.currentNode);
    if (content && !walker.currentNode.parentElement.closest('.lang-switch')) texts.push(content);
  }

  return texts;
}

describe('the assembled page', () => {
  it('serves the project screenshots from this repository, so a rename elsewhere cannot break them', () => {
    const { document } = openPage();
    const sources = [...document.querySelectorAll('#projetos img.shot')].map(image => image.getAttribute('src'));

    assert.equal(sources.length, 7);
    for (const source of sources) assert.ok(fs.existsSync(new URL(`../${source}`, import.meta.url)), source);
  });

  it('shows the current year and the years of experience in both places', () => {
    const { window, document } = openPage();
    startPortfolio(window, new Date(2030, 0, 15));
    const years = [...document.querySelectorAll('.years-experience')];

    assert.match(textOf(document.querySelector('footer')), /^© 2030 Paulo Cardoso/);
    assert.deepEqual(
      years.map(element => [element.textContent, element.getAttribute('value')]),
      [
        ['13', '13'],
        ['13', '13'],
      ]
    );
  });

  it('keeps the calculated numbers in English', () => {
    const { window, document } = openPage({ savedLanguage: 'en' });
    startPortfolio(window, new Date(2030, 0, 15));

    assert.equal(textOf(document.querySelector('.stat')), '13 yearsof software engineering');
    assert.match(textOf(document.querySelector('footer')), /^© 2030 Paulo Cardoso · Built with/);
  });

  it('main.js connects everything in the browser window, on the current date', async () => {
    const { window, document, scroll } = openPage();
    globalThis.window = window;

    await import('../js/main.js');

    assert.match(textOf(document.querySelector('footer')), new RegExp(`^© ${new Date().getFullYear()} `));
    assert.equal(scroll.observed.size, document.querySelectorAll('.reveal').length);
    delete globalThis.window;
  });
});

describe('content', () => {
  it('every text with an accent has an English version', () => {
    const untranslated = pageTexts(openPage()).filter(
      content => /[à-ú]/i.test(content) && !(content in TEXT_EN) && !PROPER_NAMES.includes(content)
    );

    assert.deepEqual(untranslated, []);
  });

  it('no translation was left over after a text changed', () => {
    const page = openPage();
    const texts = new Set(pageTexts(page));
    const alts = [...page.document.images].map(image => image.alt);

    assert.deepEqual(
      Object.keys(TEXT_EN).filter(key => !texts.has(key)),
      []
    );
    assert.deepEqual(Object.keys(ALT_EN).sort(), alts.sort());
  });

  it('the Portuguese head is the same as in the HTML', () => {
    const { document } = openPage();

    assert.equal(document.title, META.pt.title);
    assert.equal(document.querySelector('meta[name="description"]').content, META.pt.description);
    assert.equal(document.querySelector('meta[property="og:title"]').content, META.pt.ogTitle);
    assert.equal(document.documentElement.lang, META.pt.htmlLang);
  });

  it('every internal link leads to a section that exists', () => {
    const { document } = openPage();
    const internalLinks = [...document.querySelectorAll('a[href^="#"]')].map(link => link.getAttribute('href'));

    assert.ok(internalLinks.length >= 6);
    assert.deepEqual(
      internalLinks.filter(target => !document.querySelector(target)),
      []
    );
  });

  it('the HTML preloads every module', () => {
    const { document } = openPage();
    const preloaded = [...document.querySelectorAll('link[rel=modulepreload]')].map(link => link.getAttribute('href'));
    const modules = fs.readdirSync(new URL('../js/', import.meta.url)).map(file => `js/${file}`);

    assert.deepEqual(preloaded.sort(), modules.sort());
  });
});
