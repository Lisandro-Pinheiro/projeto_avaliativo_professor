import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { InscricoesFacade } from '@core/state/inscricoes-facade';
import { PageHeader } from '@shared/components/page-header/page-header';
import { Inscricao } from '@shared/models/inscricao';
import { PrecoOuGratisPipe } from '@shared/pipes/preco-ou-gratis-pipe';

@Component({
  selector: 'app-minhas-inscricoes',
  imports: [DatePipe, RouterLink, MatButtonModule, MatCardModule, PageHeader, PrecoOuGratisPipe],
  templateUrl: './minhas-inscricoes.html',
  styleUrl: './minhas-inscricoes.scss',
})
export class MinhasInscricoes {
  protected readonly inscricoes = inject(InscricoesFacade);
  protected readonly anuncio = signal('');

  cancelar(inscricao: Inscricao): void {
    this.inscricoes.cancelar(inscricao.eventoId);
    this.anuncio.set(`Inscrição em ${inscricao.tituloEvento} cancelada.`);
  }
}
