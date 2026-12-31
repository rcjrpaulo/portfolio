import assert from 'node:assert/strict';
import fs from 'node:fs';
import { describe, it } from 'node:test';
import { startPortfolio } from '../js/app.js';
import { ALT_EN, META, TEXT_EN } from '../js/translations.js';
import { abrirPagina, texto } from './apoio.js';

// Nomes próprios que ficam em português também na versão em inglês.
const NOMES = ['Código do Zero', 'Currículo Pronto', 'Carteira na Mão', 'Imprime Aí', 'Próximo Capítulo'];

function textosDaPagina({ window, document }) {
  const caminho = document.createTreeWalker(document.body, window.NodeFilter.SHOW_TEXT);
  const textos = [];

  while (caminho.nextNode()) {
    const conteudo = texto(caminho.currentNode);
    if (conteudo && !caminho.currentNode.parentElement.closest('.lang-switch')) textos.push(conteudo);
  }

  return textos;
}

describe('a página montada', () => {
  it('mostra o ano atual e os anos de experiência nos dois lugares', () => {
    const { window, document } = abrirPagina();
    startPortfolio(window, new Date(2030, 0, 15));
    const anos = [...document.querySelectorAll('.anos-exp')];

    assert.match(texto(document.querySelector('footer')), /^© 2030 Paulo Cardoso/);
    assert.deepEqual(
      anos.map(elemento => [elemento.textContent, elemento.getAttribute('value')]),
      [
        ['13', '13'],
        ['13', '13'],
      ]
    );
  });

  it('em inglês mantém os números calculados', () => {
    const { window, document } = abrirPagina({ idiomaSalvo: 'en' });
    startPortfolio(window, new Date(2030, 0, 15));

    assert.equal(texto(document.querySelector('.stat')), '13 yearsof software engineering');
    assert.match(texto(document.querySelector('footer')), /^© 2030 Paulo Cardoso · Built with/);
  });

  it('main.js liga tudo na janela do navegador, na data de hoje', async () => {
    const { window, document, rolagem } = abrirPagina();
    globalThis.window = window;

    await import('../js/main.js');

    assert.match(texto(document.querySelector('footer')), new RegExp(`^© ${new Date().getFullYear()} `));
    assert.equal(rolagem.observados.size, document.querySelectorAll('.reveal').length);
    delete globalThis.window;
  });
});

describe('conteúdo', () => {
  it('todo texto com acento tem versão em inglês', () => {
    const semTraducao = textosDaPagina(abrirPagina()).filter(
      conteudo => /[à-ú]/i.test(conteudo) && !(conteudo in TEXT_EN) && !NOMES.includes(conteudo)
    );

    assert.deepEqual(semTraducao, []);
  });

  it('nenhuma tradução ficou sobrando depois de um texto mudar', () => {
    const pagina = abrirPagina();
    const textos = new Set(textosDaPagina(pagina));
    const alts = [...pagina.document.images].map(imagem => imagem.alt);

    assert.deepEqual(
      Object.keys(TEXT_EN).filter(chave => !textos.has(chave)),
      []
    );
    assert.deepEqual(Object.keys(ALT_EN).sort(), alts.sort());
  });

  it('o cabeçalho em português é o mesmo do HTML', () => {
    const { document } = abrirPagina();

    assert.equal(document.title, META.pt.title);
    assert.equal(document.querySelector('meta[name="description"]').content, META.pt.description);
    assert.equal(document.querySelector('meta[property="og:title"]').content, META.pt.ogTitle);
    assert.equal(document.documentElement.lang, META.pt.htmlLang);
  });

  it('todo link interno leva a uma seção que existe', () => {
    const { document } = abrirPagina();
    const internos = [...document.querySelectorAll('a[href^="#"]')].map(link => link.getAttribute('href'));

    assert.ok(internos.length >= 6);
    assert.deepEqual(
      internos.filter(destino => !document.querySelector(destino)),
      []
    );
  });

  it('o HTML adianta o carregamento de todos os módulos', () => {
    const { document } = abrirPagina();
    const adiantados = [...document.querySelectorAll('link[rel=modulepreload]')].map(link => link.getAttribute('href'));
    const modulos = fs.readdirSync(new URL('../js/', import.meta.url)).map(arquivo => `js/${arquivo}`);

    assert.deepEqual(adiantados.sort(), modulos.sort());
  });
});
