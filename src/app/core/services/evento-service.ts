// Única porta de entrada dos dados de eventos. Nenhum componente usa o HttpClient direto.
// Padrão ADAPTER: o JSON da API vira objetos de domínio (EventoFactory).
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, switchMap, throwError } from 'rxjs';
import { environment } from '@env/environment';
import { EventoBase } from '@shared/domain/evento-base';
import { EventoFactory } from '@shared/domain/evento-factory';
import { Evento, EventoDto } from '@shared/models/evento';
import { Palestrante } from '@shared/models/palestrante';

@Injectable({ providedIn: 'root' }) // Singleton fornecido pela injeção de dependência
export class EventoService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.apiEventos;

  listar(): Observable<EventoBase[]> {
    return this.http.get<Evento[]>(this.url).pipe(
      map((eventos) => eventos.map(EventoFactory.criar)),
      catchError((erro: HttpErrorResponse) => {
        const mensagem =
          erro.status === 0
            ? 'Sem conexão com o servidor. Verifique se a API está no ar (npm run api).'
            : erro.status === 404
              ? 'Registro não encontrado.'
              : 'Não foi possível carregar os eventos.';
        return throwError(() => new Error(mensagem));
      }),
    );
  }

  buscarPorId(id: number): Observable<EventoBase> {
    // O arquivo estático (produção) não tem /:id, então filtramos a lista.
    if (environment.apiEstatica) {
      return this.listar().pipe(
        switchMap((eventos) => {
          const evento = eventos.find((e) => e.id === id);
          return evento ? [evento] : throwError(() => new Error('Registro não encontrado.'));
        }),
      );
    }
    return this.http.get<Evento>(`${this.url}/${id}`).pipe(
      map(EventoFactory.criar),
      catchError((erro: HttpErrorResponse) => {
        const mensagem =
          erro.status === 0
            ? 'Sem conexão com o servidor. Verifique se a API está no ar (npm run api).'
            : erro.status === 404
              ? 'Registro não encontrado.'
              : 'Não foi possível carregar o evento.';
        return throwError(() => new Error(mensagem));
      }),
    );
  }

  buscarPalestrante(id: number): Observable<Palestrante | undefined> {
    return this.http.get<Palestrante[]>(environment.apiPalestrantes).pipe(
      map((lista) => lista.find((p) => p.id === id)),
      catchError((erro: HttpErrorResponse) => {
        const mensagem =
          erro.status === 0
            ? 'Sem conexão com o servidor. Verifique se a API está no ar (npm run api).'
            : erro.status === 404
              ? 'Registro não encontrado.'
              : 'Não foi possível carregar o palestrante.';
        return throwError(() => new Error(mensagem));
      }),
    );
  }

  criar(dados: EventoDto): Observable<Evento> {
    return this.http.post<Evento>(this.url, dados).pipe(
      catchError((erro: HttpErrorResponse) => {
        const mensagem =
          erro.status === 0
            ? 'Sem conexão com o servidor. Verifique se a API está no ar (npm run api).'
            : erro.status === 404
              ? 'Registro não encontrado.'
              : 'Não foi possível cadastrar o evento.';
        return throwError(() => new Error(mensagem));
      }),
    );
  }

  atualizar(id: number, dados: EventoDto): Observable<Evento> {
    return this.http.put<Evento>(`${this.url}/${id}`, dados).pipe(
      catchError((erro: HttpErrorResponse) => {
        const mensagem =
          erro.status === 0
            ? 'Sem conexão com o servidor. Verifique se a API está no ar (npm run api).'
            : erro.status === 404
              ? 'Registro não encontrado.'
              : 'Não foi possível salvar o evento.';
        return throwError(() => new Error(mensagem));
      }),
    );
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`).pipe(
      catchError((erro: HttpErrorResponse) => {
        const mensagem =
          erro.status === 0
            ? 'Sem conexão com o servidor. Verifique se a API está no ar (npm run api).'
            : erro.status === 404
              ? 'Registro não encontrado.'
              : 'Não foi possível excluir o evento.';
        return throwError(() => new Error(mensagem));
      }),
    );
  }
}
