export type Perfil = 'admin' | 'aluno';

/** Usuário logado. A senha NUNCA é guardada. */
export interface Usuario {
  readonly id: number;
  nome: string;
  email: string;
  perfil: Perfil;
}

export interface Credenciais {
  username: string;
  password: string;
}
