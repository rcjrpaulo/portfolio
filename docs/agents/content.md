# Conteúdo

Tudo que aparece em português está no `index.html`. O inglês está em `js/translations.js`.

| Quero mudar | Onde |
| --- | --- |
| Um texto | `index.html` e a chave correspondente em `TEXT_EN` |
| O texto alternativo de uma imagem | `alt` no `index.html` e `ALT_EN` |
| Título ou descrição da página | `<head>` do `index.html` e `META`, nas duas línguas |
| Um projeto | Um `<article class="card">` em `#projetos`, com print, texto, tags e links |
| Um repositório menor | Um `.item` em `.mini` |
| Uma experiência | Um `.job` em `#experiencia` |
| Início da carreira | `CAREER_START` em `js/experience.js` |

- A chave da tradução é o texto do nó com os espaços normalizados, incluindo a pontuação do começo e do fim. Mudou o
  português? A chave muda junto.
- Nome próprio com acento que não se traduz (como "Código do Zero") entra na lista `NOMES` de `tests/page.test.js`.
- O `10` dentro de `.anos-exp` é o valor para quem abre sem JavaScript. O certo é calculado.
- Os prints dos projetos vêm da branch `main` de cada repositório. Se o arquivo mudar de nome lá, a imagem quebra aqui.
- Mudou a aparência? Atualize `docs/prints/`.
