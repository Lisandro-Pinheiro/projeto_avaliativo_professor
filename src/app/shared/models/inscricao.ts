export interface Endereco {
  cep: string;
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
}

export interface Participante {
  nome: string;
  email: string;
  telefone: string;
  cpf: string;
  endereco: Endereco;
}

/** Guardamos um "retrato" do evento: a tela Minhas inscrições não precisa buscar nada. */
export interface Inscricao {
  readonly eventoId: number;
  readonly usuarioId: number;
  tituloEvento: string;
  dataEvento: string;
  preco: number;
  participante: Participante;
  readonly criadaEm: string;
}
