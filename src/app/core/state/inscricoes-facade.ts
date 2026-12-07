// Padrão FACADE: os componentes não precisam conhecer actions, selectors e regras.
import { Injectable, computed, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AuthService } from '@core/auth/auth-service';
import { Evento } from '@shared/models/evento';
import { Participante } from '@shared/models/inscricao';
import { calcularVagas } from '@shared/utils/vagas';
import { InscricoesActions } from './inscricoes.actions';
import { inscricoesFeature } from './inscricoes.feature';
import { inscricoesDoUsuario, motivoDeBloqueio } from './inscricoes.rules';

@Injectable({ providedIn: 'root' })
export class InscricoesFacade {
  private readonly store = inject(Store);
  private readonly auth = inject(AuthService);
  private readonly todas = this.store.selectSignal(inscricoesFeature.selectLista);

  readonly minhas = computed(() => inscricoesDoUsuario(this.todas(), this.auth.usuario()?.id));
  readonly total = computed(() => this.minhas().length);
  readonly valorTotal = computed(() => this.minhas().reduce((soma, i) => soma + i.preco, 0));

  vagasRestantes(evento: Evento): number {
    const locais = this.todas().filter((i) => i.eventoId === evento.id).length;
    return calcularVagas(evento.vagas, evento.inscritos, locais)[0];
  }

  /** Devolve a mensagem de erro, ou `null` quando a inscrição foi feita. */
  inscrever(evento: Evento, participante: Participante): string | null {
    const usuario = this.auth.usuario();
    if (!usuario) {
      return 'Entre para se inscrever.';
    }
    const vagasRestantes = this.vagasRestantes(evento);
    const inscricao = {
      eventoId: evento.id,
      usuarioId: usuario.id,
      tituloEvento: evento.titulo,
      dataEvento: evento.data,
      preco: evento.preco,
      participante,
      criadaEm: new Date().toISOString(),
    };
    const erro = motivoDeBloqueio(this.todas(), inscricao, vagasRestantes);
    if (!erro) {
      this.store.dispatch(InscricoesActions.inscrever({ inscricao, vagasRestantes }));
    }
    return erro;
  }

  cancelar(eventoId: number): void {
    const usuario = this.auth.usuario();
    if (usuario) {
      this.store.dispatch(InscricoesActions.cancelar({ eventoId, usuarioId: usuario.id }));
    }
  }
}
