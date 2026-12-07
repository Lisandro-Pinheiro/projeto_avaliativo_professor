import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Inscricao } from '@shared/models/inscricao';

export const InscricoesActions = createActionGroup({
  source: 'Inscricoes',
  events: {
    Inscrever: props<{ inscricao: Inscricao; vagasRestantes: number }>(),
    Cancelar: props<{ eventoId: number; usuarioId: number }>(),
    Restaurar: emptyProps(),
    Restauradas: props<{ lista: Inscricao[] }>(),
  },
});
