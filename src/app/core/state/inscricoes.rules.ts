// Regras de negócio puras: usadas pelo reducer e pela tela (sem duplicação).
import { Inscricao } from '@shared/models/inscricao';

export function motivoDeBloqueio(
  lista: readonly Inscricao[],
  nova: Pick<Inscricao, 'eventoId' | 'usuarioId'>,
  vagasRestantes: number,
): string | null {
  const duplicada = lista.some(
    (i) => i.eventoId === nova.eventoId && i.usuarioId === nova.usuarioId,
  );
  if (duplicada) {
    return 'Você já está inscrito(a) neste evento.';
  }
  return vagasRestantes <= 0 ? 'Não há mais vagas para este evento.' : null;
}

export const inscricoesDoUsuario = (
  lista: readonly Inscricao[],
  usuarioId: number | undefined,
): Inscricao[] => lista.filter((i) => i.usuarioId === usuarioId);
