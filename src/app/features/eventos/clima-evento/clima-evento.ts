// Carregado com @defer: só baixa e consulta a API quando a pessoa rola até aqui.
import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { ClimaService } from '@core/services/clima-service';

@Component({
  selector: 'app-clima-evento',
  template: `
    @if (clima() === undefined) {
      <p role="status">Consultando o tempo…</p>
    } @else if (clima(); as atual) {
      <p>
        Tempo agora em {{ atual.cidade }}: <strong>{{ atual.temperatura }} °C</strong>,
        {{ atual.condicao }}.
      </p>
    } @else {
      <p>Previsão do tempo indisponível no momento.</p>
    }
  `,
})
export class ClimaEvento {
  private readonly service = inject(ClimaService);
  readonly cidade = input.required<string>();

  protected readonly clima = toSignal(
    toObservable(this.cidade).pipe(switchMap((cidade) => this.service.consultar(cidade))),
  );
}
