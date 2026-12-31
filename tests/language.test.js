import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import { startLanguageSwitch, translateText } from '../js/language.js';
import { abrirPagina, bloquearLocalStorage, texto } from './apoio.js';

describe('tradução de um texto', () => {
  it('troca pelo inglês e mantém os espaços em volta', () => {
    assert.equal(translateText(' anos'), ' years');
    assert.equal(translateText('\n  Vamos conversar\n'), "\n  Let's talk\n");
  });

  it('ignora a quebra de linha que o HTML tem no meio da frase', () => {
    assert.equal(translateText('Como esses\n      produtos são feitos'), 'How these products are built');
  });

  it('deixa como está o que não tem tradução', () => {
    assert.equal(translateText('TypeScript'), 'TypeScript');
  });
});

describe('troca de idioma na página', () => {
  let window, document;
  const clicar = idioma => document.querySelector(`[data-lang=${idioma}]`).click();
  const titulo = () => texto(document.querySelector('#sobre h2'));
  const meta = seletor => document.querySelector(seletor).content;
  const ativos = () => [...document.querySelectorAll('.lang-btn.active')].map(botao => botao.dataset.lang);
  const pressionados = () =>
    [...document.querySelectorAll('.lang-btn[aria-pressed=true]')].map(botao => botao.dataset.lang);

  const abrir = opcoes => {
    ({ window, document } = abrirPagina(opcoes));
  };

  beforeEach(() => abrir());

  it('abre em português e não muda nenhum texto do HTML', () => {
    const antes = document.body.textContent;

    startLanguageSwitch(window);

    assert.equal(document.body.textContent, antes);
    assert.equal(document.documentElement.lang, 'pt-BR');
    assert.deepEqual(ativos(), ['pt']);
  });

  it('em inglês traduz o texto, a descrição das imagens e o cabeçalho da página', () => {
    startLanguageSwitch(window);
    clicar('en');

    assert.equal(titulo(), 'Engineering that ships, with AI in the process');
    assert.equal(document.querySelector('.avatar').alt, 'Photo of Paulo Cardoso');
    assert.equal(document.documentElement.lang, 'en');
    assert.match(meta('meta[name="description"]'), /Open-source projects and free products for Brazil/);
    assert.equal(meta('meta[property="og:title"]'), 'Paulo Cardoso | Portfolio');
    assert.deepEqual(ativos(), ['en']);
    assert.deepEqual(pressionados(), ['en']);
  });

  it('de volta ao português, a página fica igual à original', () => {
    startLanguageSwitch(window);
    const original = document.documentElement.outerHTML;

    clicar('en');
    assert.notEqual(document.documentElement.outerHTML, original);
    clicar('pt');

    assert.equal(document.documentElement.outerHTML, original);
  });

  it('não traduz os próprios botões de idioma', () => {
    startLanguageSwitch(window);
    clicar('en');

    assert.match(texto(document.querySelector('.lang-switch')), /ENGLISH.*PORTUGUÊS/);
  });

  it('lembra a escolha na próxima visita', () => {
    startLanguageSwitch(window);
    clicar('en');
    assert.equal(window.localStorage.getItem('portfolio-lang'), 'en');

    abrir({ idiomaSalvo: 'en' });
    startLanguageSwitch(window);
    assert.equal(document.documentElement.lang, 'en');
  });

  it('idioma salvo que não existe abre em português', () => {
    abrir({ idiomaSalvo: 'fr' });
    startLanguageSwitch(window);

    assert.equal(document.documentElement.lang, 'pt-BR');
  });

  it('com o localStorage bloqueado a troca continua funcionando', () => {
    bloquearLocalStorage(window);
    startLanguageSwitch(window);
    clicar('en');

    assert.equal(document.documentElement.lang, 'en');
  });
});
