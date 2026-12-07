import { calcularVagas, ordenarPorData, textoVagas } from './vagas';

describe('vagas', () => {
  it('calcula restantes e ocupação (caminho feliz)', () => {
    expect(calcularVagas(40, 30)).toEqual([10, 75]);
    expect(calcularVagas(40, 30, 2)).toEqual([8, 80]);
  });

  it('nunca devolve vagas negativas nem divide por zero', () => {
    expect(calcularVagas(10, 15)).toEqual([0, 100]);
    expect(calcularVagas(0, 0)).toEqual([0, 100]);
  });

  it('descreve as vagas com sufixo padrão ou informado', () => {
    expect(textoVagas(3)).toBe('3 vagas');
    expect(textoVagas(3, 'lugares')).toBe('3 lugares');
    expect(textoVagas(0)).toBe('Esgotado');
  });

  it('ordena por data sem alterar a lista original', () => {
    const lista = [{ data: '2027-03-01' }, { data: '2027-01-01' }];

    expect(ordenarPorData(lista)[0].data).toBe('2027-01-01');
    expect(lista[0].data).toBe('2027-03-01');
  });
});
