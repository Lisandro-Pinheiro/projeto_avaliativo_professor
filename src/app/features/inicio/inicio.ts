import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { EventoService } from '@core/services/evento-service';
import { ordenarPorData } from '@shared/utils/vagas';

@Component({
  selector: 'app-inicio',
  imports: [DatePipe, RouterLink, MatButtonModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  protected readonly proximos = toSignal(
    inject(EventoService)
      .listar()
      .pipe(
        map((eventos) => ordenarPorData(eventos).slice(0, 3)),
        catchError(() => of([])), // a página inicial continua útil sem a API
      ),
    { initialValue: [] },
  );
}
