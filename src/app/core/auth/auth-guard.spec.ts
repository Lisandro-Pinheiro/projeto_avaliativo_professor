import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  Route,
  RouterStateSnapshot,
  UrlSegment,
  UrlTree,
  provideRouter,
} from '@angular/router';
import { entrarComo } from '../../../testing/sessao-falsa';
import { authGuard, perfilGuard } from './auth-guard';

describe('guards', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient()] });
  });

  const entrarEm = (url: string) =>
    TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, { url } as RouterStateSnapshot),
    );
  const abrirAdmin = () =>
    TestBed.runInInjectionContext(() =>
      perfilGuard('admin')({} as Route, [new UrlSegment('admin', {})], {} as never),
    );

  it('manda para o login guardando o destino', () => {
    expect(String(entrarEm('/inscricoes') as UrlTree)).toBe('/login?returnUrl=%2Finscricoes');
  });

  it('libera quem está logado', () => {
    entrarComo('aluno');

    expect(entrarEm('/inscricoes')).toBeTrue();
  });

  it('nega a área admin para o aluno', () => {
    entrarComo('aluno');

    expect(String(abrirAdmin())).toBe('/acesso-negado');
  });

  it('libera a área admin para o admin', () => {
    entrarComo('admin');

    expect(abrirAdmin()).toBeTrue();
  });
});
