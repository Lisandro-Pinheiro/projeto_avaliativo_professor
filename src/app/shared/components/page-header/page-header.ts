import { Component, input } from '@angular/core';

/** Título padrão: garante um único <h1> por página. */
@Component({
  selector: 'app-page-header',
  template: `
    <header class="page-header">
      <h1>{{ titulo() }}</h1>
      @if (subtitulo()) {
        <p>{{ subtitulo() }}</p>
      }
    </header>
  `,
  styles: `
    .page-header {
      margin-block: 1.5rem 1rem;
    }
    p {
      color: var(--texto-suave);
    }
  `,
})
export class PageHeader {
  readonly titulo = input.required<string>();
  readonly subtitulo = input<string>('');
}
