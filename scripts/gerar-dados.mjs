// Gera db.json (json-server) e os arquivos estáticos de public/api a partir da mesma fonte.
// Uso: node scripts/gerar-dados.mjs
import { writeFileSync } from 'node:fs';

const palestrantes = [
  { id: 1, nome: 'Ana Souza', mini: 'Engenheira front-end e mentora de comunidades', foto: 'img/palestrante.svg' },
  { id: 2, nome: 'Bruno Lima', mini: 'Analista de dados', foto: 'img/palestrante.svg' },
  { id: 3, nome: 'Carla Dias', mini: 'Recrutadora técnica', foto: 'img/palestrante.svg' },
  { id: 4, nome: 'Diego Rocha', mini: 'Desenvolvedor back-end', foto: 'img/palestrante.svg' },
];
const imagens = { 'Front-End': 'img/front-end.svg', 'Back-End': 'img/back-end.svg', Dados: 'img/dados.svg', Carreira: 'img/carreira.svg' };
// [titulo, categoria, modalidade, data, cidade, preco, vagas, inscritos, palestranteId]
const linhas = [
  ['Angular na prática: do zero ao deploy', 'Front-End', 'presencial', '2027-02-20T19:00:00', 'Florianópolis', 0, 40, 36, 1],
  ['Dashboards com Power BI para iniciantes', 'Dados', 'online', '2027-02-25T20:00:00', '', 49.9, 60, 28, 2],
  ['Como montar um portfólio que contrata', 'Carreira', 'presencial', '2027-03-02T18:30:00', 'Joinville', 0, 50, 32, 3],
  ['APIs REST com Node e json-server', 'Back-End', 'online', '2027-03-05T19:00:00', '', 0, 80, 35, 4],
  ['Acessibilidade na web: do teste ao deploy', 'Front-End', 'presencial', '2027-03-12T19:00:00', 'Blumenau', 30, 25, 21, 1],
  ['NgRx na prática: estado global sem dor', 'Front-End', 'online', '2027-03-18T20:00:00', '', 0, 100, 73, 1],
  ['SQL para quem já sabe planilha', 'Dados', 'presencial', '2027-03-25T19:00:00', 'Criciúma', 25, 30, 30, 2],
  ['Entrevista técnica sem medo', 'Carreira', 'online', '2027-04-01T19:30:00', '', 0, 120, 44, 3],
  ['Testes automatizados com Jasmine e Karma', 'Front-End', 'presencial', '2027-04-08T19:00:00', 'Florianópolis', 20, 35, 12, 1],
  ['Autenticação com JWT na prática', 'Back-End', 'online', '2027-04-15T20:00:00', '', 35, 70, 19, 4],
  ['Hackathon Cidades Inteligentes', 'Back-End', 'presencial', '2027-04-24T09:00:00', 'Chapecó', 15, 90, 41, 4],
  ['Carreira em dados: por onde começar', 'Carreira', 'online', '2027-05-06T19:00:00', '', 0, 150, 97, 2],
];
const eventos = linhas.map(([titulo, categoria, modalidade, data, cidade, preco, vagas, inscritos, palestranteId], i) => ({
  id: i + 1,
  titulo,
  descricao: `${titulo}. Encontro prático da comunidade de tecnologia de Santa Catarina, com exemplos reais e espaço para perguntas.`,
  categoria,
  modalidade,
  data,
  local: modalidade === 'presencial' ? `${cidade} - SC` : null,
  link: modalidade === 'online' ? `https://exemplo.com/ao-vivo/${i + 1}` : null,
  preco,
  vagas,
  inscritos,
  imagem: imagens[categoria],
  palestranteId,
}));
const salvar = (arquivo, dados) => writeFileSync(arquivo, JSON.stringify(dados, null, 2) + '\n');
salvar('db.json', { eventos, palestrantes });
salvar('public/api/eventos.json', eventos);
salvar('public/api/palestrantes.json', palestrantes);
