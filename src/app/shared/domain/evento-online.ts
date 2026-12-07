import { Evento } from '../models/evento';
import { EventoBase } from './evento-base';

export class EventoOnline extends EventoBase {
  override readonly modalidade = 'online';
  readonly link: string;

  constructor(dados: Evento) {
    super(dados);
    this.link = dados.link ?? '';
  }

  override obterLocalExibicao(): string {
    return 'Transmissão ao vivo';
  }
}
