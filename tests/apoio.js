import fs from 'node:fs';
import { JSDOM } from 'jsdom';

const HTML = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

export const texto = elemento => elemento.textContent.replace(/\s+/g, ' ').trim();

// A página de verdade numa janela nova. O jsdom não tem IntersectionObserver: este guarda o que é observado e deixa o
// teste dizer o que apareceu na tela.
export function abrirPagina({ idiomaSalvo } = {}) {
  const { window } = new JSDOM(HTML, { url: 'http://localhost/' });
  const rolagem = { opcoes: null, observados: new Set() };

  window.IntersectionObserver = class {
    constructor(avisar, opcoes) {
      rolagem.opcoes = opcoes;
      rolagem.aparecer = (target, isIntersecting = true) => avisar([{ target, isIntersecting }]);
    }

    observe(elemento) {
      rolagem.observados.add(elemento);
    }

    unobserve(elemento) {
      rolagem.observados.delete(elemento);
    }
  };

  if (idiomaSalvo) window.localStorage.setItem('portfolio-lang', idiomaSalvo);

  return { window, document: window.document, rolagem };
}

export function bloquearLocalStorage(window) {
  Object.defineProperty(window, 'localStorage', {
    get() {
      throw new window.DOMException('bloqueado', 'SecurityError');
    },
  });
}
