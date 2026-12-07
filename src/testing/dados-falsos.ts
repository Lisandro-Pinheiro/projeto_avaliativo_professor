// Dados de teste: pequenos e previsíveis.
import { Evento } from '../app/shared/models/evento';
import { Inscricao } from '../app/shared/models/inscricao';

export const EVENTOS_FALSOS: Evento[] = [
  {
    id: 1,
    titulo: 'Angular na prática',
    descricao: 'Workshop de Angular.',
    categoria: 'Front-End',
    modalidade: 'presencial',
    data: '2027-02-20T19:00:00',
    local: 'Florianópolis - SC',
    link: null,
    preco: 0,
    vagas: 40,
    inscritos: 36,
    imagem: 'img/front-end.svg',
    palestranteId: 1,
  },
  {
    id: 2,
    titulo: 'Dashboards para iniciantes',
    descricao: 'Dados na prática do dia a dia.',
    categoria: 'Dados',
    modalidade: 'online',
    data: '2027-02-25T20:00:00',
    local: null,
    link: 'https://exemplo.com/ao-vivo',
    preco: 49.9,
    vagas: 60,
    inscritos: 28,
    imagem: 'img/dados.svg',
    palestranteId: 2,
  },
];

export const INSCRICAO_FALSA: Inscricao = {
  eventoId: 2,
  usuarioId: 7,
  tituloEvento: 'Dashboards para iniciantes',
  dataEvento: '2027-02-25T20:00:00',
  preco: 49.9,
  criadaEm: '2026-12-01T10:00:00.000Z',
  participante: {
    nome: 'Ana Paula',
    email: 'ana@exemplo.com',
    telefone: '48999990001',
    cpf: '52998224725',
    endereco: {
      cep: '88010000',
      logradouro: 'Rua X',
      bairro: 'Centro',
      localidade: 'Florianópolis',
      uf: 'SC',
    },
  },
};
