import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '@env/environment';
import { EVENTOS_FALSOS } from '../../../../testing/dados-falsos';
import { ListaEventos } from './lista-eventos';

describe('ListaEventos (integração com o service)', () => {
  let fixture: ComponentFixture<ListaEventos>;
  let tela: HTMLElement;
  let http: HttpTestingController;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    fixture = TestBed.createComponent(ListaEventos);
    tela = fixture.nativeElement as HTMLElement;
    http = TestBed.inject(HttpTestingController);
    await fixture.whenStable();
  });

  it('mostra o carregamento e depois os cards', async () => {
    expect(tela.textContent).toContain('Carregando eventos');

    http.expectOne(environment.apiEventos).flush(EVENTOS_FALSOS);
    await fixture.whenStable();

    expect(tela.querySelectorAll('app-card-evento').length).toBe(2);
  });

  it('mostra o erro e permite tentar de novo', async () => {
    http.expectOne(environment.apiEventos).error(new ProgressEvent('error'), { status: 0 });
    await fixture.whenStable();

    const botao = tela.querySelector<HTMLButtonElement>('app-estado-tela button')!;
    expect(botao.textContent).toContain('Tentar de novo');
    botao.click();

    http.expectOne(environment.apiEventos).flush([]);
    await fixture.whenStable();
    expect(tela.textContent).toContain('Nenhum evento encontrado');
  });
});
