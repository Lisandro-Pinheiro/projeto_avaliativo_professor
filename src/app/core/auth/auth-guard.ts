import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { Perfil } from '@shared/models/usuario';
import { AuthService } from './auth-service';

/** AUTENTICAÇÃO: está logado? Guarda o destino para voltar depois do login. */
export const authGuard: CanActivateFn = (_rota, estado) =>
  inject(AuthService).estaLogado() ||
  inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: estado.url } });

/** AUTORIZAÇÃO: tem o perfil certo? Com canMatch o código da área nem é baixado. */
export function perfilGuard(perfil: Perfil): CanMatchFn {
  return (_rota, segmentos) => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (!auth.estaLogado()) {
      const returnUrl = '/' + segmentos.map((s) => s.path).join('/');
      return router.createUrlTree(['/login'], { queryParams: { returnUrl } });
    }
    return auth.usuario()?.perfil === perfil || router.createUrlTree(['/acesso-negado']);
  };
}
