# Roteiro do vídeo (até 8 minutos)

Antes de gravar: API e aplicação rodando, quadro do Trello aberto, editor no projeto, janela
anônima do navegador.

| Tempo | Mostrar | Dizer |
| --- | --- | --- |
| 0:00–0:40 | página inicial | quem sou, o problema e o objetivo da TechAgenda |
| 0:40–2:20 | busca e filtros; detalhe; login com `averyp`; inscrição com CEP; contador; cancelar | o que cada passo resolve |
| 2:20–3:00 | `/admin` como aluno (negado); entrar com `emilys`; criar, editar, excluir | diferença entre autenticar e autorizar |
| 3:00–3:40 | terminal: `npm run api`, `npm start`, `npm run test:ci` | como executar; o que os testes cobrem |
| 3:40–5:10 | `core/state/`: actions, reducer, selectors, effects | "o componente pede à Facade, que dispara uma action; o reducer calcula o novo estado; o selector entrega à tela; o effect grava no localStorage" |
| 5:10–6:00 | `app.routes.ts`, `auth-guard.ts`, `auth-interceptor.ts` | `authGuard` (está logado?), `perfilGuard` com `canMatch` (pode?), interceptor envia o token só para quem deve |
| 6:00–7:10 | Trello | backlog, as 2 sprints, como organizei as tarefas antes de programar, retrospectiva |
| 7:10–7:40 | Git Graph | quais branches criei e o objetivo de cada uma |
| 7:40–8:00 | README, melhorias | o que faltou e o que faria diferente |

**Perguntas obrigatórias (seção 5.5):** objetivo e demonstração; como executar (rodando
`npm run test:ci`); NgRx e proteção de rotas no código; Trello e Scrum; organização das tarefas;
branches; o que melhorar.
