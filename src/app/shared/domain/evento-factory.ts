// Padrão FACTORY: quem recebe o dado da API não precisa saber qual subclasse criar.
import { Evento } from '../models/evento';
import { EventoBase } from './evento-base';
import { EventoOnline } from './evento-online';
import { EventoPresencial } from './evento-presencial';

export class EventoFactory {
  private constructor() {} // só métodos estáticos

  static criar(dto: Evento): EventoBase {
    return dto.modalidade === 'online' ? new EventoOnline(dto) : new EventoPresencial(dto);
  }
}
