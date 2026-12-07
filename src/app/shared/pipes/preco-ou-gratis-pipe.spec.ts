// Escrito ANTES da implementação (TDD): veja no Git o commit "testa pipe precoOuGratis (vermelho)".
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { PrecoOuGratisPipe } from './preco-ou-gratis-pipe';

registerLocaleData(localePt);

describe('PrecoOuGratisPipe', () => {
  const pipe = new PrecoOuGratisPipe();

  it('mostra "Gratuito" quando o preço é zero', () => {
    expect(pipe.transform(0)).toBe('Gratuito');
  });

  it('formata em reais os demais valores', () => {
    expect(pipe.transform(49.9)).toContain('49,90');
    expect(pipe.transform(49.9)).toContain('R$');
  });

  it('avisa quando o preço não foi informado ou é negativo', () => {
    expect(pipe.transform(undefined)).toBe('Preço a confirmar');
    expect(pipe.transform(-1)).toBe('Preço a confirmar');
  });
});
