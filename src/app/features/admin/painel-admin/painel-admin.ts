import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { BehaviorSubject, catchError, filter, of, switchMap } from 'rxjs';
import { EventoService } from '@core/services/evento-service';
import { environment } from '@env/environment';
import { PageHeader } from '@shared/components/page-header/page-header';
import { EventoBase } from '@shared/domain/evento-base';
import { ConfirmarExclusao } from '../confirmar-exclusao/confirmar-exclusao';

@Component({
  selector: 'app-painel-admin',
  imports: [DatePipe, RouterLink, MatButtonModule, PageHeader],
  templateUrl: './painel-admin.html',
  styleUrl: './painel-admin.scss',
})
export class PainelAdmin {
  private readonly service = inject(EventoService);
  private readonly dialogo = inject(MatDialog);
  private readonly aviso = inject(MatSnackBar);
  private readonly recarregar$ = new BehaviorSubject<void>(undefined);

  protected readonly somenteLeitura = environment.apiEstatica;
  protected readonly eventos = toSignal(
    this.recarregar$.pipe(
      switchMap(() =>
        this.service.listar().pipe(
          catchError((erro: Error) => {
            this.avisar(erro.message);
            return of([]);
          }),
        ),
      ),
    ),
    { initialValue: [] },
  );

  excluir(evento: EventoBase): void {
    this.dialogo
      .open(ConfirmarExclusao, { data: evento.titulo })
      .afterClosed()
      .pipe(
        filter(Boolean),
        switchMap(() => this.service.excluir(evento.id)),
      )
      .subscribe({
        next: () => {
          this.avisar('Evento excluído.');
          this.recarregar$.next();
        },
        error: (erro: Error) => this.avisar(erro.message),
      });
  }

  private avisar(mensagem: string): void {
    this.aviso.open(mensagem, 'OK', { duration: 5000 });
  }
}
