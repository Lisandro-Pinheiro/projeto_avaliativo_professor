// API externa via RapidAPI. A chave vem de chaves.ts, que NÃO é versionado.
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, InjectionToken, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { chaves } from '@env/chaves';
import { environment } from '@env/environment';
import { Clima, RespostaClima } from '@shared/models/clima';

/** Token de injeção: os testes trocam a chave sem tocar no código (Inversão de Dependência). */
export const CHAVE_RAPIDAPI = new InjectionToken<string>('CHAVE_RAPIDAPI', {
  providedIn: 'root',
  factory: () => chaves.rapidApi,
});

@Injectable({ providedIn: 'root' })
export class ClimaService {
  private readonly http = inject(HttpClient);
  private readonly chave = inject(CHAVE_RAPIDAPI);

  /** Devolve `null` quando a previsão não está disponível: a tela mostra um texto alternativo. */
  consultar(cidade: string): Observable<Clima | null> {
    if (!this.chave) {
      return of(null);
    }
    const headers = new HttpHeaders({
      'x-rapidapi-key': this.chave,
      'x-rapidapi-host': new URL(environment.apiClima).host,
    });
    return this.http
      .get<RespostaClima>(`${environment.apiClima}/current.json`, {
        headers,
        params: { q: cidade, lang: 'pt' },
      })
      .pipe(
        map(({ location, current }) => ({
          cidade: location.name,
          temperatura: current.temp_c,
          condicao: current.condition.text,
        })),
        // Erro de rede, chave inválida ou limite de requisições (429): segue sem previsão.
        catchError(() => of(null)),
      );
  }
}
