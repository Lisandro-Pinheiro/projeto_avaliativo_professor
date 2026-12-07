# TechAgenda: agenda de eventos de tecnologia (GABARITO DO PROFESSOR)

> **Material do professor.** Esta é a solução completa do Projeto Avaliativo do Módulo 2
> (Front-End Angular T1, SENAI/SC). Não compartilhe este repositório com a turma.

Comunidades de tecnologia divulgam eventos em planilhas e grupos de mensagens: a informação se
perde e ninguém sabe quantas vagas restam. A TechAgenda reúne os eventos em um só lugar e permite
a inscrição com poucos cliques.

![Lista de eventos](docs/img/02-eventos.png)

| Link da aplicação publicada | Quadro do Trello | Vídeo (até 8 min) |
| --- | --- | --- |
| _a preencher após o deploy_ | _a preencher_ | _a preencher_ |

## Sumário

- [Como executar](#como-executar)
- [Ambiente](#ambiente)
- [Arquitetura](#arquitetura)
- [Do TypeScript ao JavaScript](#do-typescript-ao-javascript)
- [POO em JavaScript e em TypeScript](#poo-em-javascript-e-em-typescript)
- [Boas práticas e padrões](#boas-práticas-e-padrões)
- [Testes](#testes)
- [Acessibilidade e teste com teclado](#acessibilidade-e-teste-com-teclado)
- [Relato de depuração](#relato-de-depuração)
- [GitHub: GitFlow e plugins](#github-gitflow-e-plugins)
- [Agilidade](#agilidade)
- [Deploy](#deploy)
- [Melhorias futuras](#melhorias-futuras)
- [Documentos de apoio](#documentos-de-apoio)

## Como executar

```bash
npm install
npm run api        # terminal 1: json-server em http://localhost:3001
npm start          # terminal 2: aplicação em http://localhost:4200
npm test           # testes em modo interativo (Karma)
npm run test:ci    # testes uma única vez, sem abrir janela
npm run build      # versão de produção em dist/tech-agenda
```

**Usuários de teste (DummyJSON)**

| Usuário | Senha | Perfil |
| --- | --- | --- |
| `emilys` | `emilyspass` | admin |
| `averyp` | `averyppass` | aluno |

**Chave do RapidAPI (opcional).** Assine o plano gratuito da WeatherAPI no RapidAPI e crie a
variável de ambiente antes de iniciar: `RAPIDAPI_KEY=sua-chave npm start`
(no PowerShell: `$env:RAPIDAPI_KEY='sua-chave'; npm start`). O script
`scripts/gerar-chaves.mjs` gera `src/environments/chaves.ts`, que está no `.gitignore`.
Sem chave, o detalhe do evento mostra "Previsão do tempo indisponível no momento".

## Ambiente

| Ferramenta | Versão usada |
| --- | --- |
| Node.js | 22 |
| npm | 10 |
| Angular CLI / Angular | 22.2 |
| Angular Material | 22.3 |
| NgRx | 22 |
| TypeScript | 6.0 (modo `strict`) |
| Testes | Jasmine + Karma, axe-core |

## Arquitetura

```
src/app/
├── core/        o que existe uma vez só: layout, autenticação, services, estado (NgRx)
├── shared/      peças reutilizáveis: modelos, domínio, pipe, diretiva, utils, componentes
├── features/    uma pasta por tela, todas carregadas sob demanda (lazy loading)
├── app.config.ts   providers: router, HttpClient + interceptor, NgRx, ngx-mask, pt-BR
└── app.routes.ts   mapa de rotas e guards
```

```mermaid
flowchart LR
  Tela[Componentes das features] --> Service[EventoService / CepService / ClimaService]
  Service --> API[(json-server / viaCEP / RapidAPI)]
  Tela --> Facade[InscricoesFacade]
  Facade -->|action| Reducer
  Reducer --> Store[(Store)]
  Store -->|selector| Facade
  Reducer -.-> Effects -.-> LocalStorage[(localStorage)]
  Login --> Auth[AuthService com signals]
  Auth --> Guards
  Auth --> Interceptor --> API
```

Regras de dependência: `features` usa `core` e `shared`; `core` usa `shared`; `shared` não usa
ninguém. Os aliases `@core`, `@shared`, `@features` e `@env` estão no `tsconfig.json`, e
`shared/index.ts` é o barrel.

| Rota | Página | Acesso |
| --- | --- | --- |
| `/` | Início | público |
| `/eventos`, `/eventos/:id` | Lista e detalhe | público |
| `/eventos/:id/inscricao` | Inscrição | logado |
| `/inscricoes` | Minhas inscrições | logado |
| `/contato`, `/login`, `/acesso-negado` | Contato, login, 403 | público |
| `/admin`, `/admin/eventos/novo`, `/admin/eventos/:id/editar` | CRUD | admin (`canMatch`) |
| `**` | 404 | público |

## Do TypeScript ao JavaScript

O navegador não executa TypeScript. O compilador (`tsc`) confere os tipos e gera JavaScript;
os tipos desaparecem na saída.

- `tsconfig.json` define **como** compilar: `strict` liga as verificações rigorosas, `target`
  escolhe a versão do JavaScript gerado e `paths` cria os aliases. `tsconfig.app.json` e
  `tsconfig.spec.json` dizem **quais arquivos** entram na aplicação e nos testes.
- `npx tsc -p tsconfig.app.json --noEmit` confere os tipos sem gerar arquivos.
- `ng build` usa o compilador do Angular (que chama o `tsc` e compila os templates) e o esbuild
  para juntar e minificar. A saída vai para `dist/tech-agenda/browser/`: `index.html`, um `main`
  pequeno, vários `chunk-*.js` (um por rota preguiçosa), o CSS e a pasta `public/` copiada. Os
  nomes têm um _hash_ para o navegador não usar versão antiga do cache.

## POO em JavaScript e em TypeScript

O JavaScript é baseado em **protótipos**: a palavra `class` é uma forma mais legível de montar a
cadeia de protótipos, sem tipos, sem `abstract` e sem `private` no sentido do compilador (existem
campos `#privados`). O TypeScript acrescenta, em tempo de compilação, tipos, `private`,
`protected`, `readonly`, classes abstratas e `implements`. Depois de compilado volta a ser o
mesmo modelo de protótipos.

No projeto: [`EventoBase`](src/app/shared/domain/evento-base.ts) é abstrata e implementa
`Evento`; [`EventoPresencial`](src/app/shared/domain/evento-presencial.ts) e
[`EventoOnline`](src/app/shared/domain/evento-online.ts) herdam dela e sobrescrevem
`obterLocalExibicao()`; [`EventoFactory.criar()`](src/app/shared/domain/evento-factory.ts) é o
método estático.

## Boas práticas e padrões

### Código limpo

- Nomes que dizem a intenção: `motivoDeBloqueio`, `destinoSeguro`, `ajustarValidadores`.
- Regras fora dos componentes, em funções puras (`vagas.ts`, `filtrar-eventos.ts`,
  `validar-cpf.ts`, `inscricoes.rules.ts`), fáceis de testar.
- Comentários explicam o porquê, não repetem o código.
- Prettier versionado (`.prettierrc`): `npm run format`.
- Sem duplicação: um único `tratarErro` para as chamadas HTTP e um único `EstadoTela` para
  carregando, erro e vazio.
- Nenhum erro engolido em silêncio: a pessoa sempre vê uma mensagem ou um conteúdo alternativo.

### SOLID

| Princípio | Exemplo real | Arquivo |
| --- | --- | --- |
| **S**RP, responsabilidade única | `tratarErro` só traduz erro HTTP em mensagem | `core/services/tratar-erro.ts` |
| **O**CP, aberto/fechado | Um filtro novo entra na lista `CRITERIOS` sem mudar `filtrarEventos` | `shared/utils/filtrar-eventos.ts` |
| **L**SP, substituição de Liskov | Cards e listas recebem `EventoBase`; presencial e online funcionam no mesmo lugar | `shared/components/card-evento/` |
| **I**SP, segregação de interfaces | `Credenciais`, `Usuario` e `Participante` separados: ninguém recebe campo que não usa | `shared/models/` |
| **D**IP, inversão de dependência | `ClimaService` depende do token `CHAVE_RAPIDAPI`, não do arquivo de chaves; o teste injeta outra | `core/services/clima-service.ts` |

### Padrões de projeto

| Categoria | Padrão | Onde |
| --- | --- | --- |
| Criação | Factory | `shared/domain/evento-factory.ts` |
| Criação | Singleton por DI | `@Injectable({ providedIn: 'root' })` nos services |
| Estrutural | Facade | `core/state/inscricoes-facade.ts` |
| Estrutural | Adapter | `paraUsuario` em `core/auth/auth-service.ts` |
| Estrutural | Decorator | `core/auth/auth-interceptor.ts` |
| Comportamental | Strategy | `shared/utils/filtrar-eventos.ts` |
| Comportamental | Observer | fluxos RxJS em `features/eventos/lista-eventos/` |
| Arquitetural | Flux/Redux | `core/state/` (NgRx) |
| Arquitetural | Organização por features | `features/` com lazy loading |

### Refatoração: tratamento de erro duplicado

**Antes**, cada método do `EventoService` repetia o mesmo bloco:

```ts
return this.http.get<Evento[]>(this.url).pipe(
  catchError((erro: HttpErrorResponse) => {
    const mensagem =
      erro.status === 0
        ? 'Sem conexão com o servidor. Verifique se a API está no ar (npm run api).'
        : erro.status === 404
          ? 'Registro não encontrado.'
          : 'Não foi possível carregar os eventos.';
    return throwError(() => new Error(mensagem));
  }),
);
```

**Depois**, a regra existe em um só lugar:

```ts
return this.http
  .get<Evento[]>(this.url)
  .pipe(catchError(tratarErro('Não foi possível carregar os eventos.')));
```

**Motivo:** mudar uma mensagem exigia alterar vários pontos, com risco de esquecer um. A mudança
foi feita com os testes do service passando antes e depois (commit `refatora:` na branch
`feature/api-service`).

## Testes

`npm run test:ci` executa **53 testes**.

| Exigência | Onde |
| --- | --- |
| Pipe com TDD (commit vermelho, depois verde) | `shared/pipes/preco-ou-gratis-pipe.spec.ts` |
| Service com `HttpTestingController` (sucesso e erro) | `core/services/evento-service.spec.ts` |
| Reducer e selectors | `core/state/inscricoes.feature.spec.ts` |
| Integração com Store real | `features/inscricoes/minhas-inscricoes/minhas-inscricoes.spec.ts` |
| axe-core em páginas | `app/acessibilidade.spec.ts` |
| Rotas protegidas (regressão) | `app/app.routes.spec.ts` |

A regra `region` do axe é desligada em `src/testing/acessibilidade.ts` porque os componentes são
testados isolados, sem o `<main>` da página (justificativa no próprio arquivo).

## Acessibilidade e teste com teclado

Foi usado: `header`, `nav`, `main`, `footer`; um `h1` por página; link "Pular para o conteúdo";
`mat-label` em todos os campos (o Material liga `aria-invalid` e `aria-describedby` às mensagens);
imagens decorativas com `alt=""`; botões repetidos com `aria-label` contendo o nome do evento;
avisos em `role="status"`.

**Teste só com o teclado** (Tab, Shift+Tab, Enter, Espaço), em `/eventos`, `/contato` e `/login`:

| O que foi feito | O que foi observado | Decisão |
| --- | --- | --- |
| Tab a partir do topo | "Pular para o conteúdo" é o primeiro item; depois logo, menu, filtros e cards, na ordem visual | mantido |
| Enter no link de pular | O foco vai para o `<main>` | mantido |
| Tab até botões e campos do Material | O contorno de foco quase não aparecia | **corrigido** com `mat.strong-focus-indicators` |
| Enter em um card | O detalhe abre e o título da aba muda, mas o foco volta ao início do documento | **melhoria futura:** mover o foco para o `h1` a cada navegação |

## Relato de depuração

**Sintoma.** Sem estar logado, ao abrir `/inscricoes` a página privada aparecia normalmente.
Nenhum erro no console e os testes unitários do guard passavam.

![Página privada aberta por um visitante](docs/img/depuracao-guard.png)

**Como foi encontrado.** Um roteiro automatizado percorreu os fluxos no Chrome e esperava ser
levado ao `/login`. Os testes do guard passavam porque chamavam a função isolada, nunca a rota.
Com o console limpo, a suspeita foi de que o guard não estava falhando, e sim nunca sendo
executado. (Para mostrar em aula: com o bug, um _breakpoint_ dentro de `authGuard`, na aba
Sources, não é atingido.)

**Causa.**

```ts
canActivate: [() => import('@core/auth/auth-guard').then((m) => m.authGuard)];
```

Essa função não executa o guard: ela devolve uma `Promise` que resolve para a própria função
`authGuard`. O Angular recebe um valor que não é `false` nem `UrlTree` e deixa passar.

**Correção.** `canActivate: [authGuard]` e um teste de regressão com as rotas reais
(`app.routes.spec.ts`). Lição: testar a unidade não garante que ela está ligada no lugar certo.

## GitHub: GitFlow e plugins

`main` recebe apenas releases; `develop` integra; cada funcionalidade nasce em `feature/*` a
partir da `develop`. As branches não são apagadas. Os textos dos pull requests estão em
[docs/pull-requests.md](docs/pull-requests.md).

| Branch | Objetivo |
| --- | --- |
| `feature/setup-projeto` | projeto, SCSS, aliases, scripts e API simulada |
| `feature/migracao-vagas` | JavaScript legado e sua migração para TypeScript |
| `feature/modelos-dominio` | interfaces, classes e factory |
| `feature/pipe-diretiva` | pipe com TDD e diretiva de vagas |
| `feature/api-service` | services e tratamento de erro |
| `feature/lista-eventos` | listagem, busca e filtros |
| `feature/detalhe-evento` | detalhe e clima |
| `feature/autenticacao` | login, interceptor e guards |
| `feature/estado-inscricoes` | NgRx |
| `feature/formularios` | inscrição, contato, minhas inscrições e proteção das rotas |
| `feature/admin` | CRUD |
| `feature/layout` | acabamento do layout e acessibilidade |
| `feature/testes-acessibilidade` | testes de integração e axe |
| `feature/deploy-documentacao` | publicação e documentação |

**Plugins (VS Code).** _Git Graph_ para conferir de qual ponto cada branch saiu e onde foi
integrada; _GitLens_ para ver em que commit e por que uma linha mudou; _GitHub Pull Requests_
para abrir e revisar o pull request sem sair do editor.

## Agilidade

**O que são e por que importam.** Metodologias ágeis entregam o produto em partes pequenas e
frequentes, aprendendo com o retorno a cada ciclo. Importam porque requisitos mudam: descobrir um
erro em uma semana custa muito menos do que no fim do projeto.

| | Scrum | Kanban |
| --- | --- | --- |
| Ritmo | sprints de duração fixa | fluxo contínuo |
| Papéis | Product Owner, Scrum Master, time | não obrigatórios |
| Controle | meta e itens da sprint | limite de trabalho em andamento (WIP) |
| Mudanças | entram na próxima sprint | entram quando há capacidade |

**Ferramentas:** Trello, Jira, GitHub Projects, Azure Boards.

**Aplicação no projeto** (modelo de registro; o quadro completo está em
[docs/trello.md](docs/trello.md)). Em um projeto individual a pessoa acumula os três papéis:
como PO ordena o backlog, como Scrum Master cuida dos impedimentos e como time desenvolve.

| Sprint | Meta | Entrega |
| --- | --- | --- |
| 1 | Navegar pelo catálogo | setup, migração, domínio, pipe, services, lista e detalhe |
| 2 | Inscrever-se e administrar | autenticação, NgRx, formulários, admin, testes e deploy |

- **Planning:** escolher as histórias que cabem na meta.
- **Daily:** um comentário no card em cada dia de trabalho (feito, próximo, impedimento).
- **Review:** demonstrar o que ficou pronto.
- **Retrospectiva:** _deu certo:_ regras em funções puras facilitaram os testes. _Melhorar:_
  percorrer o fluxo no navegador mais cedo (o bug do guard passou pelos testes unitários).
  _Ação:_ escrever um teste de rota para cada tela protegida junto com a tela.
- **Definição de pronto:** funcionando, testes passando, pull request revisado e integrado.

## Deploy

O build de produção lê `public/api/eventos.json` e `palestrantes.json`; por isso a gravação do
admin fica desativada na versão publicada, com aviso na tela.

- **Netlify:** importar o repositório; `netlify.toml` já define comando, pasta e redirecionamento.
- **Firebase Hosting:** `npm run build` e depois `firebase deploy`; `firebase.json` já está pronto.

## Melhorias futuras

Foco no título a cada navegação; busca e filtros na URL; tema escuro; PWA; back-end real para
controlar vagas entre usuários (hoje as inscrições ficam no navegador); validação do token no
servidor (o guard protege a tela, não os dados).

## Documentos de apoio

- [Guia de correção: critério por critério](docs/guia-de-correcao.md)
- [Quadro do Trello: cards e sprints](docs/trello.md)
- [Roteiro do vídeo](docs/roteiro-video.md)
- [Descrições dos pull requests](docs/pull-requests.md)

![Inscrição com viaCEP](docs/img/07-inscricao.png)
![Painel admin](docs/img/11-admin.png)
<img src="docs/img/m1-inicio.png" alt="Início no celular" width="260" />
