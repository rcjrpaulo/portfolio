# Arquitetura

O HTML em português é o conteúdo. O JavaScript só melhora: calcula números, troca o idioma e anima a rolagem.

```
index.html ── js/main.js ── js/app.js ─┬─ experience.js   ano e anos de experiência
                                       ├─ language.js ── translations.js
                                       └─ reveal.js
```

## Regras

- **Cada módulo recebe o `window` ou o `document` de fora.** Só `main.js` usa o global. É isso que deixa o teste abrir a
  página de verdade em outra janela.
- **A ordem em `app.js` importa:** os números entram antes do idioma, porque o tradutor guarda o texto original de cada
  nó no momento em que começa.
- **`language.js` não conhece os textos**, só o mecanismo. Os textos estão em `translations.js`.
- **Módulo novo** ganha uma linha `modulepreload` no `index.html`. Sem ela o navegador só descobre o arquivo depois de
  ler quem o importa. Um teste confere.

## Como a tradução funciona

1. `createTranslator` guarda cada nó de texto e cada `alt` com o valor original.
2. Em inglês, procura o texto, sem espaços sobrando, em `TEXT_EN`. Não achou? Fica como está.
3. Em português, devolve o original guardado. Por isso a volta é exata.

Um parágrafo com `<span>` no meio são vários nós, e cada pedaço é uma chave.

## Aparência

Uma folha de estilo, na ordem da página. Cores e raio são variáveis no `:root`. O layout muda em 640px e 720px. O tema é
sempre escuro. As seções com `.reveal` começam invisíveis e aparecem pela classe `in`, posta por `reveal.js`: **sem
JavaScript elas não aparecem**.

## Decisões

- **Sem empacotador.** São seis arquivos pequenos e o Pages serve com HTTP/2. Um build traria manutenção sem ganho
  visível.
- **Dicionário em vez de duas páginas.** O texto fica num lugar só, mas o buscador indexa apenas o português.

## Referências

- [Preload modules](https://web.dev/articles/modulepreload), web.dev: lista plana com todos os módulos
- [Headings and sections](https://web.dev/learn/html/headings-and-sections), web.dev: um `main` por página
- [More HTML](https://web.dev/learn/accessibility/more-html), web.dev: idioma da página e dos trechos em outra língua
- [Test runner](https://nodejs.org/docs/latest-v22.x/api/test.html), Node.js
- [Usage](https://html-validate.org/usage/index.html), html-validate: predefinição para conviver com o Prettier
