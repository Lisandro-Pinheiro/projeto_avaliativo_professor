# Descrições dos pull requests

Modelo de título, descrição, forma de testar e ponto de melhoria da auto-revisão (RF27).
No histórico deste repositório cada integração é um merge `--no-ff` da `feature/*` na `develop`.

| Branch | O que mudou | Como testar | Auto-revisão: o que melhorar |
| --- | --- | --- | --- |
| `feature/setup-projeto` | Angular com SCSS, aliases, Prettier, scripts, `db.json` | `npm start` e `npm run api` | validar o formato do `db.json` em um teste |
| `feature/migracao-vagas` | `vagas.js` commitado e depois migrado para `vagas.ts` | `npm run test:ci` | tupla nomeada deixa a leitura mais clara |
| `feature/modelos-dominio` | interfaces, `EventoBase`, subclasses, factory | testes da factory | o factory poderia validar dados ausentes |
| `feature/pipe-diretiva` | pipe (TDD) e diretiva de vagas | specs do pipe e da diretiva | tornar o limite de "últimas vagas" configurável |
| `feature/api-service` | services e `tratarErro` | spec com `HttpTestingController` | cache da lista para a versão estática |
| `feature/lista-eventos` | início, lista, busca e filtros | digitar na busca; derrubar a API | sincronizar filtros com a URL |
| `feature/detalhe-evento` | detalhe, `@defer`, clima | `/eventos/1` e `/eventos/999` | buscar um palestrante por id, não a lista |
| `feature/autenticacao` | login, interceptor, guards | entrar e sair; specs do guard e do interceptor | renovar o token quando expirar |
| `feature/estado-inscricoes` | actions, reducer, selectors, effects, facade | specs de estado | guardar menos dados pessoais no navegador |
| `feature/formularios` | inscrição, viaCEP, contato, minhas inscrições, rotas protegidas e correção do guard | CPF inválido; CEP inexistente; abrir `/inscricoes` sem login | avisar antes de sair com o formulário preenchido |
| `feature/admin` | painel, formulário e confirmação | criar, editar e excluir com `emilys` | escolher o palestrante por nome |
| `feature/layout` | cabeçalho, rodapé, estilos, foco visível | 390, 768 e 1280 px; só teclado | mover o foco ao `h1` a cada navegação |
| `feature/testes-acessibilidade` | integração, axe, rotas | `npm run test:ci` | testes de ponta a ponta |
| `feature/deploy-documentacao` | Netlify, Firebase, README | `npm run build` | publicar automaticamente a cada release |
| `develop` → `main` | release 1.0.0 | todo o checklist da proposta | etiquetar a versão |

> Para abrir pull requests reais no GitHub, crie-os pela interface a partir destas branches antes
> de integrar, ou use este documento como modelo para a turma.
