# Portfólio — Paulo Cardoso

[![CI](https://github.com/rcjrpaulo/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/rcjrpaulo/portfolio/actions/workflows/ci.yml)

**Acesse: [rcjrpaulo.github.io/portfolio](https://rcjrpaulo.github.io/portfolio/)**

Página de portfólio de Paulo Cardoso, Squad Lead & Specialist Software Engineer (AI Engineering · Agentic Workflows · Node.js · TypeScript · React Native · AWS).

Reúne sobre, projetos em evidência com prints (Te Entendo, Código do Zero, Currículo Pronto, Quanto Fica, Carteira na Mão, Imprime Aí e Próximo Capítulo), experiência, skills e contato.

Site 100% estático (HTML, CSS e JavaScript, sem framework e sem build), publicado no GitHub Pages. As imagens dos projetos vêm dos próprios repositórios.

## Exemplos

Prints do site no ar. Clique para abrir.

<a href="https://rcjrpaulo.github.io/portfolio/"><img src="docs/prints/inicio.png" alt="Início do portfólio, com foto, cargo e links" width="800"></a>

| Projetos | Experiência | No celular |
| --- | --- | --- |
| <a href="https://rcjrpaulo.github.io/portfolio/"><img src="docs/prints/projetos.png" alt="Seção de projetos com os prints de cada um" height="300"></a> | <a href="https://rcjrpaulo.github.io/portfolio/"><img src="docs/prints/experiencia.png" alt="Linha do tempo da trajetória profissional" height="300"></a> | <a href="https://rcjrpaulo.github.io/portfolio/"><img src="docs/prints/celular.png" alt="Portfólio aberto no celular" height="300"></a> |

## Destaques técnicos

- **Zero dependência na página:** módulos nativos do navegador, com o carregamento adiantado por `modulepreload`.
- **Português e inglês sem duplicar a página:** o HTML em português é a fonte, e o inglês entra por um dicionário. Um teste acusa texto sem tradução e tradução que sobrou.
- **Funciona com o armazenamento do navegador bloqueado:** só deixa de lembrar o idioma escolhido.
- **HTML validado e testes com cobertura mínima de 99%** em cada PR, com o test runner do próprio Node.

## Desenvolvimento

Precisa do Node 22 ou mais novo só para as ferramentas.

```bash
npm install
npm start              # http://localhost:8000 (módulos não carregam abrindo o arquivo direto)
npm test               # testes; npm run coverage mede a cobertura
npm run lint           # ESLint e validação do HTML
npm run format:check   # Prettier (format aplica)
```

| Caminho | O que é |
| --- | --- |
| `index.html` | Todo o conteúdo, em português |
| `css/portfolio.css` | Aparência |
| `js/` | Idioma, anos de experiência e seções que aparecem ao rolar |
| `tests/` | Testes, com a página de verdade no jsdom |

A organização do código, as regras do repositório e os guias para agentes de IA estão no [AGENTS.md](AGENTS.md).
