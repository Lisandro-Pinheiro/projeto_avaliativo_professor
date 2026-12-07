// Componente REATIVO: a tela é o resultado de dois fluxos (dados da API e filtros).
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import {
  BehaviorSubject,
  Observable,
  catchError,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  map,
  of,
  startWith,
  switchMap,
} from 'rxjs';
import { EventoService } from '@core/services/evento-service';
import { CardEvento } from '@shared/components/card-evento/card-evento';
import { EstadoTela } from '@shared/components/estado-tela/estado-tela';
import { PageHeader } from '@shared/components/page-header/page-header';
import { EventoBase } from '@shared/domain/evento-base';
import { CATEGORIAS, Categoria, MODALIDADES, Modalidade } from '@shared/models/evento';
import { filtrarEventos } from '@shared/utils/filtrar-eventos';

type Carga =
  | { status: 'carregando' }
  | { status: 'erro'; mensagem: string }
  | { status: 'ok'; eventos: EventoBase[] };

@Component({
  selector: 'app-lista-eventos',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    PageHeader,
    EstadoTela,
    CardEvento,
  ],
  templateUrl: './lista-eventos.html',
  styleUrl: './lista-eventos.scss',
})
export class ListaEventos {
  private readonly service = inject(EventoService);
  private readonly router = inject(Router);

  protected readonly categorias = CATEGORIAS;
  protected readonly modalidades = MODALIDADES;
  protected readonly filtros = inject(FormBuilder).nonNullable.group({
    termo: '',
    categoria: '' as Categoria | '',
    modalidade: '' as Modalidade | '',
  });

  private readonly recarregar$ = new BehaviorSubject<void>(undefined);

  private readonly carga$: Observable<Carga> = this.recarregar$.pipe(
    // switchMap: um novo pedido cancela o anterior.
    switchMap(() =>
      this.service.listar().pipe(
        map((eventos): Carga => ({ status: 'ok', eventos })),
        catchError((erro: Error) => of<Carga>({ status: 'erro', mensagem: erro.message })),
        startWith<Carga>({ status: 'carregando' }),
      ),
    ),
  );

  private readonly filtros$ = this.filtros.valueChanges.pipe(
    debounceTime(300),
    startWith(null),
    map(() => this.filtros.getRawValue()),
    distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
  );

  protected readonly tela = toSignal(
    combineLatest([this.carga$, this.filtros$]).pipe(
      map(([carga, filtros]): Carga =>
        carga.status === 'ok'
          ? { status: 'ok', eventos: filtrarEventos(carga.eventos, filtros) }
          : carga,
      ),
    ),
    { initialValue: { status: 'carregando' } as Carga },
  );

  recarregar(): void {
    this.recarregar$.next();
  }

  limparFiltros(): void {
    this.filtros.reset();
  }

  inscrever(evento: EventoBase): void {
    this.router.navigate(['/eventos', evento.id, 'inscricao']);
  }
}
