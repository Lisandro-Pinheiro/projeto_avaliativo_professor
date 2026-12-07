import { Evento } from '../models/evento';
import { EventoBase } from './evento-base';

export class EventoPresencial extends EventoBase {
  override readonly modalidade = 'presencial';
  readonly local: string;

  constructor(dados: Evento) {
    super(dados);
    this.local = dados.local ?? 'Local a confirmar';
  }

  override obterLocalExibicao(): string {
    return this.local;
  }

  /** "Florianópolis - SC" -> "Florianópolis" (usado na consulta de clima). */
  get cidade(): string {
    return this.local.split('-')[0].trim();
  }
}
