# AGENTS.md

Orientações para agentes de IA que trabalham neste repositório.

## Sobre o projeto

Clone do [TabNews](https://www.tabnews.com.br), uma plataforma de conteúdo e discussão para pessoas da área de tecnologia. O projeto é construído de forma incremental e didática, no estilo do curso.dev: cada etapa adiciona uma camada nova (páginas, API, banco de dados, testes, autenticação etc.).

Por isso, o estado atual do código pode estar bem atrás do produto final. **Não suponha que uma funcionalidade do TabNews existe aqui: confira no código.**

## Stack

- **Next.js** com **React**. As versões exatas estão no `package.json`, que é a fonte de verdade.
- **App Router** (pasta `app/`). Não crie rotas na pasta `pages/`. Componentes são Server Components por padrão; use `'use client'` só quando precisar de estado, efeitos ou APIs do navegador.
- JavaScript. Não introduza TypeScript, novas dependências ou ferramentas sem um pedido claro.

## Como trabalhar aqui

- **Leia antes de afirmar.** Estrutura de pastas, scripts e dependências mudam com frequência; consulte `package.json` e a árvore de arquivos atual em vez de confiar em descrições antigas (inclusive esta).
- **Passos pequenos.** O projeto avança aos poucos. Prefira mudanças mínimas e focadas no que foi pedido, sem antecipar etapas futuras.
- **Siga as convenções que já existem** no código (nomes, formato dos componentes, organização), em vez de impor padrões novos.
- **Idioma:** converse com o usuário em português. Código e nomes de identificadores seguem o padrão já usado nos arquivos.
- **Segredos:** arquivos `.env*` são ignorados pelo git. Nunca commite credenciais.
- **Git:** só faça commit ou push quando pedirem.

## Comandos comuns

Veja a seção `scripts` do `package.json` para a lista atualizada. Normalmente:

- `npm install`: instala as dependências
- `npm run dev`: servidor de desenvolvimento
- `npm run build` / `npm start`: build e execução em modo de produção

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
