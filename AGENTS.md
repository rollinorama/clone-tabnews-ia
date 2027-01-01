# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://www.tabnews.com.br/), a comunidade de conteúdo de tecnologia, feito como exercício de curso com ajuda de agentes de IA.

## Stack

- Next.js (App Router)
- React
- JavaScript (sem TypeScript)

As versões estão no `package.json`.

## Scripts

- `npm run dev`: servidor de desenvolvimento
- `npm run services:up`: sobe o Postgres local no Docker (credenciais em `.env.development`)
- `npm run services:down`: desliga o Postgres (os dados ficam no volume)
- `npm run build`: build de produção
- `npm run start`: servidor de produção
- `npm test`: sobe o Postgres, faz o build, sobe o servidor, roda os testes (Vitest) e desliga o servidor (precisa do Docker)
- `npm run lint`: ESLint
- `npm run format`: formata com Prettier
- `npm run format:check`: confere a formatação

## Git

Siga o GitHub flow:

1. Antes de começar, atualize a `main` (`git fetch origin`) e crie a branch a partir de `origin/main`.
2. Leve a mudança para a `main` por Pull Request.
3. Depois do merge, apague a branch remota e a local.

## Testes

Toda rota precisa de um teste E2E em `tests/`, que acessa o servidor e o banco de verdade, sem mocks.
