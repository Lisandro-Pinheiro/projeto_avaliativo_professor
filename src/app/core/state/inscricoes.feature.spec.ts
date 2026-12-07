import { INSCRICAO_FALSA } from '../../../testing/dados-falsos';
import { InscricoesActions } from './inscricoes.actions';
import { estadoInicial, inscricoesFeature } from './inscricoes.feature';

describe('feature inscricoes', () => {
  const { reducer } = inscricoesFeature;
  const inscrever = (vagasRestantes = 10) =>
    InscricoesActions.inscrever({ inscricao: INSCRICAO_FALSA, vagasRestantes });

  it('adiciona uma inscrição', () => {
    const estado = reducer(estadoInicial, inscrever());

    expect(estado.lista).toEqual([INSCRICAO_FALSA]);
    expect(estado.erro).toBeNull();
  });

  it('não permite inscrição duplicada', () => {
    const estado = reducer(reducer(estadoInicial, inscrever()), inscrever());

    expect(estado.lista.length).toBe(1);
    expect(estado.erro).toContain('já está inscrito');
  });

  it('respeita o limite de vagas', () => {
    const estado = reducer(estadoInicial, inscrever(0));

    expect(estado.lista).toEqual([]);
    expect(estado.erro).toContain('Não há mais vagas');
  });

  it('cancela somente a inscrição do usuário informado', () => {
    const inicial = { lista: [INSCRICAO_FALSA, { ...INSCRICAO_FALSA, usuarioId: 8 }], erro: null };

    const estado = reducer(inicial, InscricoesActions.cancelar({ eventoId: 2, usuarioId: 7 }));

    expect(estado.lista.map((i) => i.usuarioId)).toEqual([8]);
  });

  it('o selector conta as inscrições de um evento', () => {
    const selector = inscricoesFeature.selectPorEvento(2);

    expect(selector.projector([INSCRICAO_FALSA])).toBe(1);
    expect(selector.projector([])).toBe(0);
  });
});
