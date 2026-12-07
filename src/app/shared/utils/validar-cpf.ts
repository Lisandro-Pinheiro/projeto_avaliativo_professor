import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Confere os dois dígitos verificadores do CPF. Aceita com ou sem máscara. */
export function cpfValido(cpf: string): boolean {
  const digitos = cpf.replace(/\D/g, '');
  // 111.111.111-11 passa na conta, mas não é um CPF real.
  if (digitos.length !== 11 || /^(\d)\1{10}$/.test(digitos)) {
    return false;
  }
  return [9, 10].every(
    (posicao) => digitoVerificador(digitos, posicao) === Number(digitos[posicao]),
  );
}

function digitoVerificador(digitos: string, tamanho: number): number {
  let soma = 0;
  for (let i = 0; i < tamanho; i++) {
    soma += Number(digitos[i]) * (tamanho + 1 - i);
  }
  return ((soma * 10) % 11) % 10;
}

/** Validador personalizado para Reactive Forms. Campo vazio é tarefa do `required`. */
export function cpfValidator(controle: AbstractControl<string>): ValidationErrors | null {
  return !controle.value || cpfValido(controle.value) ? null : { cpf: true };
}
