import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'precoOuGratis' })
export class PrecoOuGratisPipe implements PipeTransform {
  transform(_valor: number | null | undefined): string {
    return ''; // ainda não implementado (TDD: fase vermelha)
  }
}
