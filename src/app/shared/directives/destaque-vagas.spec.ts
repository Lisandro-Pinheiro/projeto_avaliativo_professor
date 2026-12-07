import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DestaqueVagas } from './destaque-vagas';

@Component({
  imports: [DestaqueVagas],
  template: '<span [appDestaqueVagas]="restantes()"></span>',
})
class Hospedeiro {
  readonly restantes = signal(30);
}

describe('DestaqueVagas', () => {
  async function renderizar(restantes: number): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(Hospedeiro);
    fixture.componentInstance.restantes.set(restantes);
    await fixture.whenStable();
    return fixture.nativeElement.querySelector('span') as HTMLElement;
  }

  it('mostra a quantidade sem destaque quando há muitas vagas', async () => {
    const span = await renderizar(30);

    expect(span.textContent).toBe('30 vagas');
    expect(span.classList).not.toContain('vagas--ultimas');
  });

  it('destaca com texto quando restam 5 ou menos', async () => {
    const span = await renderizar(5);

    expect(span.textContent).toBe('Últimas vagas: 5');
    expect(span.classList).toContain('vagas--ultimas');
  });

  it('informa esgotado', async () => {
    expect((await renderizar(0)).textContent).toBe('Esgotado');
  });
});
