// Padrão DECORATOR: acrescenta o token ao pedido sem que os services saibam disso.
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '@env/environment';
import { AuthService } from './auth-service';

/** Lista do que PODE receber o token. viaCEP e RapidAPI ficam de fora. */
const DESTINOS_PERMITIDOS = [
  environment.apiAuth,
  environment.apiEventos,
  environment.apiPalestrantes,
];

export const authInterceptor: HttpInterceptorFn = (pedido, proximo) => {
  const token = inject(AuthService).token();
  const permitido = DESTINOS_PERMITIDOS.some((destino) => pedido.url.startsWith(destino));

  if (!token || !permitido) {
    return proximo(pedido);
  }
  return proximo(pedido.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
