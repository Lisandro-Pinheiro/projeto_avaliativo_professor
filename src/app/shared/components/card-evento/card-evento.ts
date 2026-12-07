// Componente de apresentação: recebe dados por @Input e avisa a página por @Output.
import { DatePipe, NgClass, NgOptimizedImage } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { DestaqueVagas } from '../../directives/destaque-vagas';
import { EventoBase } from '../../domain/evento-base';
import { PrecoOuGratisPipe } from '../../pipes/preco-ou-gratis-pipe';

@Component({
  selector: 'app-card-evento',
  imports: [
    DatePipe,
    NgClass,
    NgOptimizedImage,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    PrecoOuGratisPipe,
    DestaqueVagas,
  ],
  templateUrl: './card-evento.html',
  styleUrl: './card-evento.scss',
})
export class CardEvento {
  @Input({ required: true }) evento!: EventoBase;
  /** Os cards da primeira linha são o maior conteúdo visível (LCP): carregam antes. */
  @Input() prioridade = false;
  @Output() readonly inscrever = new EventEmitter<EventoBase>();
}
