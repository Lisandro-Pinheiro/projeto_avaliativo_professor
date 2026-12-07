// Um único lugar para transformar erros HTTP em mensagens que a pessoa entende.
import { HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';

export function tratarErro(mensagemPadrao: string) {
  return (erro: unknown): Observable<never> => {
    const status = erro instanceof HttpErrorResponse ? erro.status : undefined;
    const mensagem =
      status === 0
        ? 'Sem conexão com o servidor. Verifique se a API está no ar (npm run api).'
        : status === 404
          ? 'Registro não encontrado.'
          : mensagemPadrao;
    return throwError(() => new Error(mensagem));
  };
}
