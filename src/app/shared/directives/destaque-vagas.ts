// Diretiva de ATRIBUTO personalizada (RF10). Informa por TEXTO, nunca só por cor.
import { Directive, computed, input } from '@angular/core';
import { LIMITE_ULTIMAS_VAGAS, textoVagas } from '../utils/vagas';

@Directive({
  selector: '[appDestaqueVagas]',
  host: {
    class: 'vagas',
    '[class.vagas--ultimas]': 'ultimas()',
    '[class.vagas--esgotado]': 'restantes() <= 0',
    '[textContent]': 'texto()',
  },
})
export class DestaqueVagas {
  readonly restantes = input.required<number>({ alias: 'appDestaqueVagas' });

  protected readonly ultimas = computed(
    () => this.restantes() > 0 && this.restantes() <= LIMITE_ULTIMAS_VAGAS,
  );
  protected readonly texto = computed(() =>
    this.ultimas() ? `Últimas vagas: ${this.restantes()}` : textoVagas(this.restantes()),
  );
}
