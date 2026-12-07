import { TestBed } from '@angular/core/testing';
import { provideEffects } from '@ngrx/effects';
import { Store, provideState, provideStore } from '@ngrx/store';
import { INSCRICAO_FALSA } from '../../../testing/dados-falsos';
import { InscricoesActions } from './inscricoes.actions';
import * as effects from './inscricoes.effects';
import { inscricoesFeature } from './inscricoes.feature';

describe('effects de inscrições', () => {
  function criarStore(): Store {
    TestBed.configureTestingModule({
      providers: [
        provideStore(),
        provideState(inscricoesFeature),
        provideEffects({ restaurar: effects.restaurar, persistir: effects.persistir }),
      ],
    });
    return TestBed.inject(Store);
  }

  beforeEach(() => localStorage.clear());

  it('persiste a inscrição no localStorage', () => {
    criarStore().dispatch(
      InscricoesActions.inscrever({ inscricao: INSCRICAO_FALSA, vagasRestantes: 5 }),
    );

    expect(localStorage.getItem(effects.CHAVE_INSCRICOES)).toContain('Dashboards');
  });

  it('restaura as inscrições ao abrir a aplicação', () => {
    localStorage.setItem(effects.CHAVE_INSCRICOES, JSON.stringify([INSCRICAO_FALSA]));

    const store = criarStore();

    expect(store.selectSignal(inscricoesFeature.selectLista)()).toEqual([INSCRICAO_FALSA]);
  });

  it('ignora conteúdo corrompido', () => {
    localStorage.setItem(effects.CHAVE_INSCRICOES, '{quebrado');

    const store = criarStore();

    expect(store.selectSignal(inscricoesFeature.selectLista)()).toEqual([]);
  });
});
