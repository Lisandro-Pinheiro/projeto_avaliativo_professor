import { formatCurrency } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'precoOuGratis' })
export class PrecoOuGratisPipe implements PipeTransform {
  transform(preco: number | null | undefined): string {
    if (preco === null || preco === undefined || preco < 0) {
      return 'Preço a confirmar';
    }
    return preco === 0 ? 'Gratuito' : formatCurrency(preco, 'pt-BR', 'R$', 'BRL');
  }
}
