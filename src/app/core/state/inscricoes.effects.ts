// EFFECTS: efeitos colaterais (localStorage) ficam fora do reducer.
import { inject } from '@angular/core';
import { Actions, ROOT_EFFECTS_INIT, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { map, tap, withLatestFrom } from 'rxjs';
import { Inscricao } from '@shared/models/inscricao';
import { InscricoesActions } from './inscricoes.actions';
import { inscricoesFeature } from './inscricoes.feature';

export const CHAVE_INSCRICOES = 'techagenda.inscricoes';

function lerDoNavegador(): Inscricao[] {
  try {
    const lista: unknown = JSON.parse(localStorage.getItem(CHAVE_INSCRICOES) ?? '[]');
    return Array.isArray(lista) ? (lista as Inscricao[]) : [];
  } catch {
    return []; // conteúdo corrompido: começa vazio em vez de quebrar a aplicação
  }
}

export const restaurar = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(ROOT_EFFECTS_INIT, InscricoesActions.restaurar),
      map(() => InscricoesActions.restauradas({ lista: lerDoNavegador() })),
    ),
  { functional: true },
);

export const persistir = createEffect(
  (actions$ = inject(Actions), store = inject(Store)) =>
    actions$.pipe(
      ofType(InscricoesActions.inscrever, InscricoesActions.cancelar),
      withLatestFrom(store.select(inscricoesFeature.selectLista)),
      tap(([, lista]) => localStorage.setItem(CHAVE_INSCRICOES, JSON.stringify(lista))),
    ),
  { functional: true, dispatch: false },
);
