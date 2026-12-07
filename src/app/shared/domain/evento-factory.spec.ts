import { EVENTOS_FALSOS } from '../../../testing/dados-falsos';
import { EventoFactory } from './evento-factory';
import { EventoOnline } from './evento-online';
import { EventoPresencial } from './evento-presencial';

describe('EventoFactory', () => {
  it('cria um evento presencial com o endereço como local', () => {
    const evento = EventoFactory.criar(EVENTOS_FALSOS[0]);

    expect(evento).toBeInstanceOf(EventoPresencial);
    expect(evento.obterLocalExibicao()).toBe('Florianópolis - SC');
  });

  it('cria um evento online', () => {
    const evento = EventoFactory.criar(EVENTOS_FALSOS[1]);

    expect(evento).toBeInstanceOf(EventoOnline);
    expect(evento.obterLocalExibicao()).toBe('Transmissão ao vivo');
  });
});
