# Portfólio — guia para agentes

Página de apresentação de Paulo Cardoso, em português e inglês: https://rcjrpaulo.github.io/portfolio/. HTML, CSS e
JavaScript puros, sem framework e sem build.

| Arquivo | Quando ler |
| --- | --- |
| `docs/agents/architecture.md` | Antes de mudar CSS ou JavaScript |
| `docs/agents/content.md` | Antes de mudar qualquer texto, projeto ou data |
| `docs/agents/testing.md` | Antes de escrever ou mudar teste |
| `docs/agents/skills/` | Guias de planejar, implementar, revisar, testar e simplificar |

## Restrições absolutas

- **Não acrescente dado pessoal.** Telefone, e-mail, endereço, foto nova ou informação de trabalho só com pedido
  explícito do dono. Repositório e página são públicos.
- **Não invente conteúdo.** Cargo, data, número e projeto vêm do dono.
- **Sem build e sem dependência na página.** O que está no `package.json` é só ferramenta.
- **Mudança de aparência ou de texto é decisão do dono.** Refatoração não muda nem um pixel.
- **Todo texto novo tem as duas línguas** (`js/translations.js`). O teste acusa.
- **`portfolio-lang` é a chave do `localStorage`**: trocar o nome apaga a escolha de quem já visitou.

## Stack

HTML, CSS e módulos nativos do navegador. Ferramentas: `node:test`, jsdom, c8, html-validate, ESLint, Prettier e Husky.

## Estrutura de pastas

```
index.html           conteúdo em português
css/portfolio.css    aparência; cores e raio em variáveis no :root
js/main.js           entrada: chama app.js com a janela do navegador
js/app.js            ordem de início
js/language.js       troca de idioma
js/translations.js   dicionário de inglês e textos do <head>
js/experience.js     anos de experiência e ano do rodapé
js/reveal.js         seções que aparecem ao rolar
tests/               testes; apoio.js abre a página no jsdom
docs/prints/         prints do README
```

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm start` | Serve em http://localhost:8000. Abrir o arquivo direto não carrega os módulos |
| `npm run lint` / `npm run lint:fix` | ESLint e, só no `lint`, html-validate |
| `npm run format:check` / `npm run format` | Prettier |
| `npm test` | Testes |
| `npm run coverage` | Testes com cobertura mínima de 99% |

## Lint, formatação e hooks

- Limites do ESLint: 400 linhas por arquivo, 80 por função, complexidade 15. Em `js/`, `console` é erro.
- O Prettier quebra linha no meio do texto do HTML. A tradução já ignora isso.
- Husky: `commit-msg` exige Conventional Commits, `pre-commit` roda lint-staged, `pre-push` roda lint e cobertura.

## Git e publicação

- Branch principal: `main`. **Merge na `main` publica o site**, com ou sem CI verde: confira antes.
- Commits em português, no formato `tipo: descrição`.
- O Pages passa os arquivos pelo Jekyll: não use chaves duplas em arquivo Markdown.

## Segurança

- Link com `target="_blank"` leva `rel="noopener"`.
- Texto entra no DOM por `nodeValue`, `textContent` ou atributo. Não use `innerHTML`.
- Sem analytics, cookie ou envio de dado. A foto e os prints vêm do GitHub.

## Definition of Done

- [ ] `npm run lint`, `npm run format:check` e `npm run coverage` passam
- [ ] A página foi aberta em 390x844 e 1280x900, nos dois idiomas, sem erro novo no console
- [ ] Refatoração? Print antes e depois iguais
- [ ] Conteúdo novo? Está nas duas línguas e foi pedido pelo dono
