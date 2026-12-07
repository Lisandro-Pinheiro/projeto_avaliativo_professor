// Cria uma sessão válida no localStorage para os testes.
import { Perfil } from '../app/shared/models/usuario';

export function entrarComo(perfil: Perfil, id = 7): void {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const token = `x.${btoa(JSON.stringify({ exp }))}.y`;
  const usuario = { id, nome: 'Pessoa de Teste', email: 'teste@exemplo.com', perfil };
  localStorage.setItem('techagenda.sessao', JSON.stringify({ token, usuario }));
}
