import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '@env/environment';
import { entrarComo } from '../../../testing/sessao-falsa';
import { authInterceptor } from './auth-interceptor';

describe('authInterceptor', () => {
  function pedir(url: string): string | null {
    TestBed.inject(HttpClient).get(url).subscribe();
    return TestBed.inject(HttpTestingController)
      .expectOne(url)
      .request.headers.get('Authorization');
  }

  beforeEach(() => {
    localStorage.clear();
    entrarComo('aluno');
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
  });

  it('envia o token para a API do projeto', () => {
    expect(pedir(environment.apiEventos)).toMatch(/^Bearer /);
  });

  it('nunca envia o token para a viaCEP', () => {
    expect(pedir(`${environment.apiCep}/88010000/json/`)).toBeNull();
  });
});
