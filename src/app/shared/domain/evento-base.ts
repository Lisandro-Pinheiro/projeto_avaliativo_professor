// POO (RF04): superclasse abstrata que implementa a interface Evento.
import { Categoria, Evento, Modalidade } from '../models/evento';
import { calcularVagas } from '../utils/vagas';

export abstract class EventoBase implements Evento {
  readonly id: number;
  titulo: string;
  descricao: string;
  categoria: Categoria;
  abstract readonly modalidade: Modalidade;
  data: string;
  preco: number;
  vagas: number;
  inscritos: number;
  imagem: string;
  palestranteId: number;

  protected constructor(dados: Evento) {
    this.id = dados.id;
    this.titulo = dados.titulo;
    this.descricao = dados.descricao;
    this.categoria = dados.categoria;
    this.data = dados.data;
    this.preco = dados.preco;
    this.vagas = dados.vagas;
    this.inscritos = dados.inscritos;
    this.imagem = dados.imagem;
    this.palestranteId = dados.palestranteId;
  }

  get vagasRestantes(): number {
    return calcularVagas(this.vagas, this.inscritos)[0];
  }

  /** Cada subclasse descreve o "onde" do seu jeito (polimorfismo). */
  abstract obterLocalExibicao(): string;
}
