import { Component, OnInit, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { EventoService } from '@core/services/evento-service';
import { environment } from '@env/environment';
import { PageHeader } from '@shared/components/page-header/page-header';
import { EventoOnline } from '@shared/domain/evento-online';
import { EventoPresencial } from '@shared/domain/evento-presencial';
import { CATEGORIAS, Categoria, EventoDto, MODALIDADES, Modalidade } from '@shared/models/evento';

@Component({
  selector: 'app-formulario-evento',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    PageHeader,
  ],
  templateUrl: './formulario-evento.html',
})
export class FormularioEvento implements OnInit {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly service = inject(EventoService);
  private readonly router = inject(Router);
  private readonly aviso = inject(MatSnackBar);

  /** Ausente na rota "novo". */
  readonly id = input<string>();

  protected readonly categorias = CATEGORIAS;
  protected readonly modalidades = MODALIDADES;
  protected readonly somenteLeitura = environment.apiEstatica;
  protected readonly salvando = signal(false);

  protected readonly form = this.fb.group({
    titulo: ['', [Validators.required, Validators.minLength(5)]],
    descricao: ['', [Validators.required, Validators.minLength(10)]],
    categoria: ['Front-End' as Categoria, Validators.required],
    modalidade: ['presencial' as Modalidade, Validators.required],
    data: ['', Validators.required],
    local: [''],
    link: [''],
    preco: [0, [Validators.required, Validators.min(0)]],
    vagas: [30, [Validators.required, Validators.min(1)]],
    inscritos: [0, [Validators.required, Validators.min(0)]],
    palestranteId: [1, [Validators.required, Validators.min(1)]],
  });

  constructor() {
    this.form.controls.modalidade.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((modalidade) => this.ajustarValidadores(modalidade));
    this.ajustarValidadores(this.form.controls.modalidade.value);
  }

  ngOnInit(): void {
    const id = this.id();
    if (!id) {
      return;
    }
    this.service.buscarPorId(Number(id)).subscribe({
      next: (evento) =>
        this.form.patchValue({
          ...evento,
          local: evento instanceof EventoPresencial ? evento.local : '',
          link: evento instanceof EventoOnline ? evento.link : '',
        }),
      error: (erro: Error) => this.avisar(erro.message),
    });
  }

  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.salvando.set(true);
    const id = this.id();
    const pedido = id
      ? this.service.atualizar(Number(id), this.paraDto())
      : this.service.criar(this.paraDto());

    pedido.subscribe({
      next: () => {
        this.avisar('Evento salvo.');
        this.router.navigateByUrl('/admin');
      },
      error: (erro: Error) => {
        this.salvando.set(false);
        this.avisar(erro.message);
      },
    });
  }

  /** Presencial exige local; online exige link. */
  private ajustarValidadores(modalidade: Modalidade): void {
    const { local, link } = this.form.controls;
    local.setValidators(modalidade === 'presencial' ? Validators.required : null);
    link.setValidators(modalidade === 'online' ? Validators.required : null);
    local.updateValueAndValidity();
    link.updateValueAndValidity();
  }

  private paraDto(): EventoDto {
    const valor = this.form.getRawValue();
    const online = valor.modalidade === 'online';
    return {
      ...valor,
      local: online ? null : valor.local,
      link: online ? valor.link : null,
      imagem: `img/${valor.categoria.toLowerCase()}.svg`,
    };
  }

  private avisar(mensagem: string): void {
    this.aviso.open(mensagem, 'OK', { duration: 5000 });
  }
}
