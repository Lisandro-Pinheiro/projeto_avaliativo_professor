import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Clima } from '@shared/models/clima';
import { CHAVE_RAPIDAPI, ClimaService } from './clima-service';

describe('ClimaService', () => {
  function preparar(chave: string) {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: CHAVE_RAPIDAPI, useValue: chave },
      ],
    });
    return { service: TestBed.inject(ClimaService), http: TestBed.inject(HttpTestingController) };
  }

  it('converte a resposta da API para o formato da aplicação', () => {
    const { service, http } = preparar('chave-de-teste');
    let clima: Clima | null = null;
    service.consultar('Joinville').subscribe((c) => (clima = c));

    const chamada = http.expectOne((r) => r.url.endsWith('/current.json'));
    expect(chamada.request.headers.get('x-rapidapi-key')).toBe('chave-de-teste');
    chamada.flush({
      location: { name: 'Joinville' },
      current: { temp_c: 24, condition: { text: 'Sol' } },
    });

    expect(clima!).toEqual({ cidade: 'Joinville', temperatura: 24, condicao: 'Sol' });
  });

  it('devolve null no limite de requisições', () => {
    const { service, http } = preparar('chave-de-teste');
    let clima: Clima | null | undefined;
    service.consultar('Joinville').subscribe((c) => (clima = c));

    http
      .expectOne((r) => r.url.endsWith('/current.json'))
      .flush({}, { status: 429, statusText: 'Too Many Requests' });

    expect(clima).toBeNull();
  });

  it('nem chama a API sem chave', () => {
    const { service, http } = preparar('');
    service.consultar('Joinville').subscribe();

    http.expectNone(() => true);
    expect().nothing();
  });
});
