import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { revealOnScroll } from '../js/reveal.js';
import { abrirPagina } from './apoio.js';

describe('seções que aparecem ao rolar', () => {
  it('observa todas e só mostra a que entrou na tela', () => {
    const { window, document, rolagem } = abrirPagina();
    revealOnScroll(window);
    const secoes = [...document.querySelectorAll('.reveal')];

    assert.deepEqual([...rolagem.observados], secoes);
    assert.equal(rolagem.opcoes.threshold, 0.08);

    rolagem.aparecer(secoes[0], false);
    assert.equal(document.querySelectorAll('.reveal.in').length, 0);

    rolagem.aparecer(secoes[1]);
    assert.deepEqual([...document.querySelectorAll('.reveal.in')], [secoes[1]]);
  });

  it('depois de mostrar, para de observar', () => {
    const { window, document, rolagem } = abrirPagina();
    revealOnScroll(window);
    const [primeira] = document.querySelectorAll('.reveal');

    rolagem.aparecer(primeira);

    assert.equal(rolagem.observados.has(primeira), false);
  });
});
