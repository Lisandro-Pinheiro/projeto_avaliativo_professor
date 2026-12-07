import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '@env/environment';
import { EventoOnline } from '@shared/domain/evento-online';
import { EVENTOS_FALSOS } from '../../../testing/dados-falsos';
import { EventoService } from './evento-service';

describe('EventoService', () => {
  let service: EventoService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(EventoService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('lista os eventos convertidos em objetos de domínio', () => {
    let quantidade = 0;
    let segundo: unknown;
    service.listar().subscribe((eventos) => {
      quantidade = eventos.length;
      segundo = eventos[1];
    });

    http.expectOne(environment.apiEventos).flush(EVENTOS_FALSOS);

    expect(quantidade).toBe(2);
    expect(segundo).toBeInstanceOf(EventoOnline);
  });

  it('devolve mensagem amigável quando a API está fora do ar', () => {
    let mensagem = '';
    service.listar().subscribe({ error: (erro: Error) => (mensagem = erro.message) });

    http.expectOne(environment.apiEventos).error(new ProgressEvent('error'), { status: 0 });

    expect(mensagem).toContain('Sem conexão');
  });

  it('informa quando o evento não existe', () => {
    let mensagem = '';
    service.buscarPorId(99).subscribe({ error: (erro: Error) => (mensagem = erro.message) });

    http
      .expectOne(`${environment.apiEventos}/99`)
      .flush({}, { status: 404, statusText: 'Not Found' });

    expect(mensagem).toBe('Registro não encontrado.');
  });

  it('envia POST, PUT e DELETE para a API', () => {
    const { id, ...dados } = EVENTOS_FALSOS[0];
    service.criar(dados).subscribe();
    service.atualizar(id, dados).subscribe();
    service.excluir(id).subscribe();

    expect(http.expectOne(environment.apiEventos).request.method).toBe('POST');
    const chamadas = http.match(`${environment.apiEventos}/${id}`);
    expect(chamadas.map((c) => c.request.method)).toEqual(['PUT', 'DELETE']);
  });
});
