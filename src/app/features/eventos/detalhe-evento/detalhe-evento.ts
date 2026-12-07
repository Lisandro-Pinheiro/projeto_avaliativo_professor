import { DatePipe, NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { Observable, catchError, map, of, startWith, switchMap } from 'rxjs';
import { EventoService } from '@core/services/evento-service';
import { InscricoesFacade } from '@core/state/inscricoes-facade';
import { EstadoTela } from '@shared/components/estado-tela/estado-tela';
import { DestaqueVagas } from '@shared/directives/destaque-vagas';
import { EventoBase } from '@shared/domain/evento-base';
import { EventoPresencial } from '@shared/domain/evento-presencial';
import { Palestrante } from '@shared/models/palestrante';
import { PrecoOuGratisPipe } from '@shared/pipes/preco-ou-gratis-pipe';
import { ClimaEvento } from '../clima-evento/clima-evento';

interface Detalhe {
  status: 'carregando' | 'erro' | 'ok';
  evento?: EventoBase;
  palestrante?: Palestrante;
}

@Component({
  selector: 'app-detalhe-evento',
  imports: [
    DatePipe,
    NgOptimizedImage,
    RouterLink,
    MatButtonModule,
    EstadoTela,
    DestaqueVagas,
    PrecoOuGratisPipe,
    ClimaEvento,
  ],
  templateUrl: './detalhe-evento.html',
  styleUrl: './detalhe-evento.scss',
})
export class DetalheEvento {
  private readonly service = inject(EventoService);
  private readonly inscricoes = inject(InscricoesFacade);

  /** Preenchido pelo parâmetro :id da rota (withComponentInputBinding). */
  readonly id = input.required<string>();

  protected readonly detalhe = toSignal(
    toObservable(this.id).pipe(switchMap((id) => this.carregar(Number(id)))),
    { initialValue: { status: 'carregando' } as Detalhe },
  );

  protected readonly restantes = computed(() => {
    const evento = this.detalhe().evento;
    return evento ? this.inscricoes.vagasRestantes(evento) : 0;
  });

  protected readonly cidade = computed(() => {
    const evento = this.detalhe().evento;
    return evento instanceof EventoPresencial ? evento.cidade : null;
  });

  private carregar(id: number): Observable<Detalhe> {
    return this.service.buscarPorId(id).pipe(
      switchMap((evento) =>
        this.service.buscarPalestrante(evento.palestranteId).pipe(
          catchError(() => of(undefined)), // sem palestrante, o evento ainda aparece
          map((palestrante): Detalhe => ({ status: 'ok', evento, palestrante })),
        ),
      ),
      catchError(() => of<Detalhe>({ status: 'erro' })),
      startWith<Detalhe>({ status: 'carregando' }),
    );
  }
}
