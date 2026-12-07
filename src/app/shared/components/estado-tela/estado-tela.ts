// Evita repetir em toda tela o mesmo bloco de "carregando / erro / vazio".
import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

export type TipoDeEstado = 'carregando' | 'erro' | 'vazio';

@Component({
  selector: 'app-estado-tela',
  imports: [MatButtonModule],
  templateUrl: './estado-tela.html',
  styleUrl: './estado-tela.scss',
})
export class EstadoTela {
  readonly tipo = input.required<TipoDeEstado>();
  readonly mensagem = input.required<string>();
  readonly rotuloAcao = input<string>('');
  readonly acao = output<void>();
}
