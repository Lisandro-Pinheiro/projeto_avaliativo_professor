// Padrão STRATEGY: cada critério de filtro é uma função independente com a mesma assinatura.
// Para criar um filtro novo basta acrescentar uma estratégia (princípio Aberto/Fechado).
import { Categoria, Evento, Modalidade } from '../models/evento';

export interface FiltrosEvento {
  termo: string;
  categoria: Categoria | '';
  modalidade: Modalidade | '';
}

type CriterioDeFiltro = (evento: Evento, filtros: FiltrosEvento) => boolean;

const normalizar = (texto: string): string =>
  texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();

const porTermo: CriterioDeFiltro = (evento, { termo }) =>
  normalizar(evento.titulo).includes(normalizar(termo));
const porCategoria: CriterioDeFiltro = (evento, { categoria }) =>
  !categoria || evento.categoria === categoria;
const porModalidade: CriterioDeFiltro = (evento, { modalidade }) =>
  !modalidade || evento.modalidade === modalidade;

const CRITERIOS: readonly CriterioDeFiltro[] = [porTermo, porCategoria, porModalidade];

export function filtrarEventos<T extends Evento>(
  eventos: readonly T[],
  filtros: FiltrosEvento,
): T[] {
  return eventos.filter((evento) => CRITERIOS.every((criterio) => criterio(evento, filtros)));
}
