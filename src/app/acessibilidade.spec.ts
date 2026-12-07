// Testes de acessibilidade: axe-core (automático) + regras específicas do projeto.
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideState, provideStore } from '@ngrx/store';
import { provideNgxMask } from 'ngx-mask';
import { inscricoesFeature } from '@core/state/inscricoes.feature';
import { environment } from '@env/environment';
import { Login } from '@features/auth/login/login';
import { Contato } from '@features/contato/contato';
import { ListaEventos } from '@features/eventos/lista-eventos/lista-eventos';
import { verificarAcessibilidade } from '../testing/acessibilidade';
import { EVENTOS_FALSOS } from '../testing/dados-falsos';
import { App } from './app';

describe('Acessibilidade', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideStore(),
        provideState(inscricoesFeature),
        provideNgxMask(),
      ],
    });
  });

  async function abrir<T>(componente: Type<T>) {
    const fixture: ComponentFixture<T> = TestBed.createComponent(componente);
    await fixture.whenStable();
    return { fixture, tela: fixture.nativeElement as HTMLElement };
  }

  it('estrutura geral sem violações', async () => {
    const { tela } = await abrir(App);

    await verificarAcessibilidade(tela);
  });

  it('lista de eventos sem violações', async () => {
    const { fixture, tela } = await abrir(ListaEventos);
    TestBed.inject(HttpTestingController).expectOne(environment.apiEventos).flush(EVENTOS_FALSOS);
    await fixture.whenStable();

    await verificarAcessibilidade(tela);
  });

  it('contato com erros visíveis sem violações', async () => {
    const { fixture, tela } = await abrir(Contato);
    tela.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await fixture.whenStable();

    await verificarAcessibilidade(tela);
  });

  it('login sem violações e com um único h1', async () => {
    const { tela } = await abrir(Login);

    expect(tela.querySelectorAll('h1').length).toBe(1);
    await verificarAcessibilidade(tela);
  });

  it('o link "Pular para o conteúdo" leva o foco ao <main>', async () => {
    const { tela } = await abrir(App);

    tela.querySelector<HTMLAnchorElement>('a.pular')!.click();

    expect(document.activeElement).toBe(tela.querySelector('main#conteudo'));
  });
});
