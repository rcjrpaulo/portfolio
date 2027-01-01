import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import { startLanguageSwitch, translateText } from '../js/language.js';
import { openPage, blockLocalStorage, textOf } from './support.js';

describe('translation of a text', () => {
  it('replaces it with English and keeps the surrounding spaces', () => {
    assert.equal(translateText(' anos'), ' years');
    assert.equal(translateText('\n  Vamos conversar\n'), "\n  Let's talk\n");
  });

  it('ignores the line break the HTML has in the middle of the sentence', () => {
    assert.equal(translateText('Como esses\n      produtos são feitos'), 'How these products are built');
  });

  it('leaves what has no translation as it is', () => {
    assert.equal(translateText('TypeScript'), 'TypeScript');
  });
});

describe('language switch on the page', () => {
  let window, document;
  const click = language => document.querySelector(`[data-lang=${language}]`).click();
  const heading = () => textOf(document.querySelector('#sobre h2'));
  const meta = selector => document.querySelector(selector).content;
  const activeButtons = () => [...document.querySelectorAll('.lang-btn.active')].map(button => button.dataset.lang);
  const pressedButtons = () =>
    [...document.querySelectorAll('.lang-btn[aria-pressed=true]')].map(button => button.dataset.lang);

  const open = options => {
    ({ window, document } = openPage(options));
  };

  beforeEach(() => open());

  it('opens in Portuguese and does not change any text of the HTML', () => {
    const before = document.body.textContent;

    startLanguageSwitch(window);

    assert.equal(document.body.textContent, before);
    assert.equal(document.documentElement.lang, 'pt-BR');
    assert.deepEqual(activeButtons(), ['pt']);
  });

  it('in English it translates the text, the image descriptions and the page head', () => {
    startLanguageSwitch(window);
    click('en');

    assert.equal(heading(), 'Engineering that ships, with AI in the process');
    assert.equal(document.querySelector('.avatar').alt, 'Photo of Paulo Cardoso');
    assert.equal(document.documentElement.lang, 'en');
    assert.match(meta('meta[name="description"]'), /Open-source projects and free products for Brazil/);
    assert.equal(meta('meta[property="og:title"]'), 'Paulo Cardoso | Portfolio');
    assert.deepEqual(activeButtons(), ['en']);
    assert.deepEqual(pressedButtons(), ['en']);
  });

  it('back in Portuguese, the page is the same as the original', () => {
    startLanguageSwitch(window);
    const original = document.documentElement.outerHTML;

    click('en');
    assert.notEqual(document.documentElement.outerHTML, original);
    click('pt');

    assert.equal(document.documentElement.outerHTML, original);
  });

  it('does not translate the language buttons themselves', () => {
    startLanguageSwitch(window);
    click('en');

    assert.match(textOf(document.querySelector('.lang-switch')), /ENGLISH.*PORTUGUÊS/);
  });

  it('remembers the choice on the next visit', () => {
    startLanguageSwitch(window);
    click('en');
    assert.equal(window.localStorage.getItem('portfolio-lang'), 'en');

    open({ savedLanguage: 'en' });
    startLanguageSwitch(window);
    assert.equal(document.documentElement.lang, 'en');
  });

  it('a saved language that does not exist opens in Portuguese', () => {
    open({ savedLanguage: 'fr' });
    startLanguageSwitch(window);

    assert.equal(document.documentElement.lang, 'pt-BR');
  });

  it('opens in English in a browser that is not in Portuguese, without saving it as a choice', () => {
    open({ browserLanguage: 'en-US' });
    startLanguageSwitch(window);

    assert.equal(document.documentElement.lang, 'en');
    assert.equal(window.localStorage.getItem('portfolio-lang'), null);
  });

  it('the saved choice wins over the language of the browser', () => {
    open({ browserLanguage: 'en-US', savedLanguage: 'pt' });
    startLanguageSwitch(window);

    assert.equal(document.documentElement.lang, 'pt-BR');
  });

  it('a link with ?lang wins over everything and an unknown value is ignored', () => {
    open({ query: '?lang=en', savedLanguage: 'pt' });
    startLanguageSwitch(window);
    assert.equal(document.documentElement.lang, 'en');

    open({ query: '?lang=toString' });
    startLanguageSwitch(window);
    assert.equal(document.documentElement.lang, 'pt-BR');
  });

  it('with localStorage blocked the switch keeps working', () => {
    blockLocalStorage(window);
    startLanguageSwitch(window);
    click('en');

    assert.equal(document.documentElement.lang, 'en');
  });
});
