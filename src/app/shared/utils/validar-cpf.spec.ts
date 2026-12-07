import { cpfValido } from './validar-cpf';

describe('cpfValido', () => {
  it('aceita um CPF com dígitos corretos, com ou sem máscara', () => {
    expect(cpfValido('529.982.247-25')).toBeTrue();
    expect(cpfValido('52998224725')).toBeTrue();
  });

  it('recusa dígito verificador errado', () => {
    expect(cpfValido('529.982.247-24')).toBeFalse();
  });

  it('recusa sequência repetida e tamanho inválido', () => {
    expect(cpfValido('111.111.111-11')).toBeFalse();
    expect(cpfValido('123')).toBeFalse();
  });
});
