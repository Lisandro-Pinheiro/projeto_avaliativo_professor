import { EVENTOS_FALSOS } from '../../../testing/dados-falsos';
import { FiltrosEvento, filtrarEventos } from './filtrar-eventos';

const SEM_FILTRO: FiltrosEvento = { termo: '', categoria: '', modalidade: '' };

describe('filtrarEventos', () => {
  it('devolve tudo quando não há filtro', () => {
    expect(filtrarEventos(EVENTOS_FALSOS, SEM_FILTRO).length).toBe(EVENTOS_FALSOS.length);
  });

  it('busca pelo título sem diferenciar maiúsculas e acentos', () => {
    const resultado = filtrarEventos(EVENTOS_FALSOS, { ...SEM_FILTRO, termo: 'PRATICA' });

    expect(resultado.map((e) => e.id)).toEqual([1]);
  });

  it('combina categoria e modalidade', () => {
    const resultado = filtrarEventos(EVENTOS_FALSOS, {
      ...SEM_FILTRO,
      categoria: 'Dados',
      modalidade: 'online',
    });

    expect(resultado.map((e) => e.id)).toEqual([2]);
  });

  it('devolve lista vazia quando nada combina', () => {
    expect(filtrarEventos(EVENTOS_FALSOS, { ...SEM_FILTRO, termo: 'cobol' })).toEqual([]);
  });
});
