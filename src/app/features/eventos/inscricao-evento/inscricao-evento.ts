// REACTIVE FORMS: máscaras, validador personalizado e endereço preenchido pela viaCEP.
import { Component, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { NgxMaskDirective } from 'ngx-mask';
import { EMPTY, catchError, filter, map, of, switchMap, tap } from 'rxjs';
import { CepService } from '@core/services/cep-service';
import { EventoService } from '@core/services/evento-service';
import { InscricoesFacade } from '@core/state/inscricoes-facade';
import { EstadoTela } from '@shared/components/estado-tela/estado-tela';
import { PageHeader } from '@shared/components/page-header/page-header';
import { cpfValidator } from '@shared/utils/validar-cpf';

@Component({
  selector: 'app-inscricao-evento',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    NgxMaskDirective,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    PageHeader,
    EstadoTela,
  ],
  templateUrl: './inscricao-evento.html',
})
export class InscricaoEvento {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly eventos = inject(EventoService);
  private readonly ceps = inject(CepService);
  private readonly inscricoes = inject(InscricoesFacade);
  private readonly router = inject(Router);
  private readonly aviso = inject(MatSnackBar);

  readonly id = input.required<string>();

  protected readonly evento = toSignal(
    toObservable(this.id).pipe(
      switchMap((id) => this.eventos.buscarPorId(Number(id)).pipe(catchError(() => of(null)))),
    ),
  );
  protected readonly semVagas = computed(() => {
    const evento = this.evento();
    return !!evento && this.inscricoes.vagasRestantes(evento) <= 0;
  });

  protected readonly erroCep = signal('');
  protected readonly enviando = signal(false);

  protected readonly form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email]],
    telefone: ['', [Validators.required, Validators.minLength(10)]],
    cpf: ['', [Validators.required, cpfValidator]],
    endereco: this.fb.group({
      cep: ['', [Validators.required, Validators.minLength(8)]],
      logradouro: '',
      bairro: '',
      localidade: ['', Validators.required],
      uf: ['', Validators.required],
    }),
    termos: [false, Validators.requiredTrue],
  });

  constructor() {
    this.form.controls.endereco.controls.cep.valueChanges
      .pipe(
        map((cep) => cep.replace(/\D/g, '')),
        filter((cep) => cep.length === 8),
        tap(() => this.erroCep.set('')),
        switchMap((cep) =>
          this.ceps.buscar(cep).pipe(
            catchError((erro: Error) => {
              this.erroCep.set(`${erro.message} Preencha o endereço manualmente.`);
              return EMPTY; // o fluxo continua vivo para o próximo CEP
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(({ logradouro, bairro, localidade, uf }) =>
        this.form.controls.endereco.patchValue({ logradouro, bairro, localidade, uf }),
      );
  }

  enviar(): void {
    const evento = this.evento();
    if (this.form.invalid || !evento) {
      this.form.markAllAsTouched();
      return;
    }
    this.enviando.set(true);
    const { termos, ...participante } = this.form.getRawValue();
    const erro = this.inscricoes.inscrever(evento, participante);
    this.enviando.set(false);

    this.aviso.open(erro ?? `Inscrição em ${evento.titulo} confirmada!`, 'OK', { duration: 5000 });
    if (!erro) {
      this.router.navigateByUrl('/inscricoes');
    }
  }
}
