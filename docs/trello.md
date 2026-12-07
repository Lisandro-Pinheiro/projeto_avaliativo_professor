# Quadro do Trello: modelo preenchido

**Listas:** `backlog` → `todo` → `doing` → `blocked` → `review` → `done`

**Limite:** um card em `doing` por vez.

**Definição de pronto (descrição da lista `done`):** código funcionando, testes passando, pull
request revisado e integrado à `develop`.

## Modelo de card

> **Título:** `feature/formularios`: inscrição em um evento
> **Membro:** seu nome
> **História:** Como aluno, quero me inscrever em um evento para garantir a minha vaga.
> **Critérios de pronto:** CPF validado; endereço preenchido pelo CEP; botão desabilitado se
> inválido; contador do cabeçalho atualizado; testes passando; PR integrado.
> **Comentário de daily:** Feito: validador de CPF. Próximo: viaCEP. Impedimento: nenhum.

## Product backlog

| # | História | Requisitos | Branch | Sprint |
| --- | --- | --- | --- | --- |
| 1 | Como time, quero o projeto configurado para começar a desenvolver | RF01, RF05 | `feature/setup-projeto` | 1 |
| 2 | Como time, quero o cálculo de vagas tipado para evitar erros | RF03 | `feature/migracao-vagas` | 1 |
| 3 | Como time, quero modelos e classes de evento para trabalhar com segurança | RF02, RF04 | `feature/modelos-dominio` | 1 |
| 4 | Como visitante, quero ver preço e vagas de forma clara | RF10 | `feature/pipe-diretiva` | 1 |
| 5 | Como time, quero centralizar o acesso à API | RF06 | `feature/api-service` | 1 |
| 6 | Como visitante, quero buscar e filtrar eventos | RF07, RF08 | `feature/lista-eventos` | 1 |
| 7 | Como visitante, quero ver os detalhes e o clima do evento | RF09, RF13 | `feature/detalhe-evento` | 1 |
| 8 | Como aluno, quero entrar para ter meus dados protegidos | RF16, RF17 | `feature/autenticacao` | 2 |
| 9 | Como aluno, quero que minhas inscrições sejam guardadas | RF14 | `feature/estado-inscricoes` | 2 |
| 10 | Como aluno, quero me inscrever, cancelar e falar com a organização | RF11, RF12, RF15 | `feature/formularios` | 2 |
| 11 | Como admin, quero manter os eventos atualizados | RF18 | `feature/admin` | 2 |
| 12 | Como pessoa usuária, quero usar no celular e só com o teclado | RF19, RF20, RF22 | `feature/layout` | 2 |
| 13 | Como time, quero testes que protejam o que foi feito | RF21 | `feature/testes-acessibilidade` | 2 |
| 14 | Como comunidade, quero o site publicado e documentado | RF23 a RF28 | `feature/deploy-documentacao` | 2 |

## Registro das sprints (exemplo de preenchimento)

> Os textos abaixo são um exemplo do nível de detalhe esperado. O aluno registra os dele, nas
> datas em que realmente trabalhar.

### Sprint 1: navegar pelo catálogo

- **Planning:** histórias 1 a 7.
- **Daily (exemplo):** "Feito: service com testes. Próximo: grade de cards. Impedimento: a
  versão estática não tem `/eventos/:id`; vou filtrar a lista."
- **Review:** catálogo navegável com busca, filtros e detalhe.

### Sprint 2: inscrever-se, administrar e publicar

- **Planning:** histórias 8 a 14.
- **Daily (exemplo):** "Feito: guards. Próximo: formulário. Impedimento: `/inscricoes` abre sem
  login; investigar a rota."
- **Review:** inscrição completa, perfis, CRUD e testes.
- **Retrospectiva:** deu certo isolar regras em funções puras; melhorar o teste do fluxo
  completo mais cedo; ação: um teste de rota para cada tela protegida.
