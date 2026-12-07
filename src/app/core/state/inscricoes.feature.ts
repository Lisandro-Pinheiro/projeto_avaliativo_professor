// ESTADO + REDUCER + SELECTORS (arquitetura Flux/Redux).
import { createFeature, createReducer, createSelector, on } from '@ngrx/store';
import { Inscricao } from '@shared/models/inscricao';
import { InscricoesActions } from './inscricoes.actions';
import { motivoDeBloqueio } from './inscricoes.rules';

export interface InscricoesState {
  lista: Inscricao[];
  erro: string | null;
}

export const estadoInicial: InscricoesState = { lista: [], erro: null };

export const inscricoesFeature = createFeature({
  name: 'inscricoes',
  reducer: createReducer(
    estadoInicial,
    on(InscricoesActions.inscrever, (estado, { inscricao, vagasRestantes }): InscricoesState => {
      const erro = motivoDeBloqueio(estado.lista, inscricao, vagasRestantes);
      // Reducer é imutável: sempre devolve um NOVO objeto.
      return erro ? { ...estado, erro } : { lista: [...estado.lista, inscricao], erro: null };
    }),
    on(InscricoesActions.cancelar, (estado, { eventoId, usuarioId }): InscricoesState => ({
      lista: estado.lista.filter((i) => i.eventoId !== eventoId || i.usuarioId !== usuarioId),
      erro: null,
    })),
    on(InscricoesActions.restauradas, (estado, { lista }): InscricoesState => ({
      ...estado,
      lista,
    })),
  ),
  extraSelectors: ({ selectLista }) => ({
    selectPorEvento: (eventoId: number) =>
      createSelector(selectLista, (lista) => lista.filter((i) => i.eventoId === eventoId).length),
  }),
});
