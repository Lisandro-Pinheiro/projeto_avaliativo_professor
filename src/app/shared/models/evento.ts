import { Palestrante } from './palestrante';

// Tipos união: o compilador só aceita estes valores.
export type Categoria = 'Front-End' | 'Back-End' | 'Dados' | 'Carreira';
export type Modalidade = 'presencial' | 'online';

export const CATEGORIAS: readonly Categoria[] = ['Front-End', 'Back-End', 'Dados', 'Carreira'];
export const MODALIDADES: readonly Modalidade[] = ['presencial', 'online'];

export interface Evento {
  readonly id: number;
  titulo: string;
  descricao: string;
  categoria: Categoria;
  modalidade: Modalidade;
  data: string; // ISO 8601
  local?: string | null; // somente presencial
  link?: string | null; // somente online
  preco: number; // 0 = gratuito
  vagas: number;
  inscritos: number;
  imagem: string;
  palestranteId: number;
}

/** Herança de interfaces (RF02). */
export interface EventoComPalestrante extends Evento {
  readonly palestrante: Palestrante;
}

/** Dados enviados à API ao criar ou editar: o id é responsabilidade do servidor. */
export type EventoDto = Omit<Evento, 'id'>;
