import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map } from 'rxjs';
import { environment } from '@env/environment';
import { Endereco } from '@shared/models/inscricao';
import { tratarErro } from './tratar-erro';

/** A viaCEP responde 200 com { erro: true } quando o CEP não existe. */
type RespostaViaCep = Endereco & { erro?: boolean | string };

@Injectable({ providedIn: 'root' })
export class CepService {
  private readonly http = inject(HttpClient);

  buscar(cep: string): Observable<Endereco> {
    const digitos = cep.replace(/\D/g, '');
    return this.http.get<RespostaViaCep>(`${environment.apiCep}/${digitos}/json/`).pipe(
      catchError(tratarErro('Não foi possível consultar o CEP.')),
      map(({ erro, ...endereco }) => {
        if (erro) {
          throw new Error('CEP não encontrado.');
        }
        return endereco;
      }),
    );
  }
}
