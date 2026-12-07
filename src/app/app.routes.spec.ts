// TESTE DE REGRESSÃO: usa as rotas reais. Nasceu de um bug em que o guard
// não era executado porque estava embrulhado em () => import(...).
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideState, provideStore } from '@ngrx/store';
import { inscricoesFeature } from '@core/state/inscricoes.feature';
import { entrarComo } from '../testing/sessao-falsa';
import { routes } from './app.routes';

describe('rotas protegidas', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideStore(),
        provideState(inscricoesFeature),
      ],
    });
  });

  async function visitar(url: string): Promise<string> {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    return TestBed.inject(Router).url;
  }

  it('visitante em /inscricoes vai para o login', async () => {
    expect(await visitar('/inscricoes')).toBe('/login?returnUrl=%2Finscricoes');
  });

  it('visitante na inscrição de um evento vai para o login', async () => {
    expect(await visitar('/eventos/1/inscricao')).toContain('/login');
  });

  it('aluno não entra no admin', async () => {
    entrarComo('aluno');

    expect(await visitar('/admin')).toBe('/acesso-negado');
  });
});
