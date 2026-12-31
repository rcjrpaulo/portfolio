# Testes

`npm test` usa o test runner do Node. `npm run coverage` mede `js/` com o c8 e exige 99% em linhas, funções, desvios e
instruções (campo `c8` do `package.json`).

| Arquivo | O que protege |
| --- | --- |
| `tests/experience.test.js` | Mês em que completa mais um ano, virada do ano |
| `tests/language.test.js` | Tradução, volta exata ao português, escolha lembrada, armazenamento bloqueado |
| `tests/reveal.test.js` | Seção aparece uma vez, só quando entra na tela |
| `tests/page.test.js` | Página montada e conteúdo: tradução faltando ou sobrando, links internos, `modulepreload` |

## Convenções

- `abrirPagina()` (`tests/apoio.js`) carrega o `index.html` de verdade numa janela nova do jsdom, com um
  `IntersectionObserver` simulado. `rolagem.aparecer(elemento)` diz que ele entrou na tela.
- Data fixa sempre pelo parâmetro `now`. Não troque o relógio global.
- `texto(elemento)` lê o texto sem as quebras de linha do HTML.
- Os títulos são em português e dizem o comportamento.

O jsdom não calcula layout. Aparência se confere no navegador, com print antes e depois.
