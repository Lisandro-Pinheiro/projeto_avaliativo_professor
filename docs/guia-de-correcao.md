# Guia de correção

Os 18 critérios da seção 6 da proposta, o que conferir e onde ver no gabarito.
Total: Apresentação 1,00 + Trello 1,50 + GitHub e README 1,50 + Aplicação 6,00 = 10,00.

## Antes de começar (5 minutos)

```bash
npm install && npm run test:ci && npm run build
npm run api   # terminal 1
npm start     # terminal 2
```

## Apresentação, Trello e GitHub

| Nº | Pontos | O que conferir | Referência |
| --- | --- | --- | --- |
| 1 | 1,00 | Vídeo de até 8 min com todos os itens da seção 5.5 | [roteiro](roteiro-video.md) |
| 2 | 0,50 | Cards com nome, história de usuário e critérios de pronto | [trello](trello.md) |
| 3 | 0,50 | Cards movimentados; 2 sprints com meta, planning, daily, review, retrospectiva | [trello](trello.md) |
| 4 | 0,50 | Um card em "doing" por vez (ver a atividade do quadro) | histórico do Trello |
| 5 | 0,75 | Branches a partir da develop, PRs revisados, TDD vermelho/verde, migração em 2 commits | `git log --graph --oneline --all` |
| 6 | 0,75 | README com todos os tópicos de 5.2 | [README](../README.md) |

## Aplicação (0,50 cada)

| Nº | Critério | Como conferir | Onde está no gabarito |
| --- | --- | --- | --- |
| 7 | API e service | desligar a API: aparece erro e "Tentar de novo"; chave do RapidAPI fora do Git | `core/services/`, `db.json` |
| 8 | TypeScript e POO | procurar `any`; ver tupla, interface que estende, classes e método estático | `shared/models/`, `shared/domain/`, `shared/utils/vagas.ts` |
| 9 | Componentes e busca | digitar na busca; "Nenhum evento encontrado"; `track` no `@for` | `features/eventos/lista-eventos/`, `shared/components/card-evento/` |
| 10 | Rotas | `/eventos/999`, `/xyz`, voltar ao destino após login | `app.routes.ts` |
| 11 | Pipe e diretiva | "Gratuito", "Últimas vagas: 4", "Esgotado" em texto | `shared/pipes/`, `shared/directives/` |
| 12 | Formulários e viaCEP | CPF `111.111.111-11` é recusado; CEP `88010-000` preenche; CEP `00000-000` avisa | `features/eventos/inscricao-evento/`, `features/contato/` |
| 13 | NgRx | inscrição duplicada é barrada; contador; recarregar mantém; Redux DevTools | `core/state/` |
| 14 | Autenticação | `/inscricoes` deslogado vai ao login; `averyp` em `/admin` vai ao acesso negado; CRUD com `emilys` | `core/auth/`, `features/admin/` |
| 15 | Estilo e responsividade | DevTools em 390, 768 e 1280 px: 1, 2 e 3 colunas | `src/styles/` |
| 16 | Testes e acessibilidade | `npm run test:ci` com 12+; relatos de teclado e depuração | arquivos `*.spec.ts`, README |
| 17 | Organização e clean code | core/shared/features; SOLID, padrões e refatoração no README | README |
| 18 | Build e deploy | link no README; recarregar `/eventos` no site publicado | `netlify.toml`, `firebase.json` |

## Erros que valem a pena testar em todo projeto

1. **Rota protegida de verdade:** abrir `/inscricoes` em janela anônima. Guard escrito como
   `() => import(...).then(m => m.authGuard)` não protege nada e não gera erro.
2. **Token vazando:** na aba Network, a chamada à viaCEP não pode ter `Authorization`.
3. **Chave no histórico:** `git log -p -S "x-rapidapi-key"` e conferir se não há chave real.
4. **Assinaturas abertas:** `subscribe` em componente sem `takeUntilDestroyed` ou `async`.
5. **Recarregar no site publicado:** sem o redirecionamento SPA dá 404.

## Pontos que o gabarito não demonstra sozinho

Dependem de contas externas e precisam ser feitos por quem entrega: link publicado, quadro real
do Trello, pull requests abertos no GitHub, vídeo e previsão do tempo com uma chave do RapidAPI.
