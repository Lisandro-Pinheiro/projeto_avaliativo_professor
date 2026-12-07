// Mapa de rotas. Cada página é baixada só quando necessária (lazy loading).
import { Routes } from '@angular/router';
import { authGuard, perfilGuard } from '@core/auth/auth-guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Início | TechAgenda',
    loadComponent: () => import('@features/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'eventos',
    loadChildren: () => import('@features/eventos/eventos.routes').then((m) => m.EVENTOS_ROUTES),
  },
  {
    path: 'inscricoes',
    title: 'Minhas inscrições | TechAgenda',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/inscricoes/minhas-inscricoes/minhas-inscricoes').then(
        (m) => m.MinhasInscricoes,
      ),
  },
  {
    path: 'contato',
    title: 'Contato | TechAgenda',
    loadComponent: () => import('@features/contato/contato').then((m) => m.Contato),
  },
  {
    path: 'login',
    title: 'Entrar | TechAgenda',
    loadComponent: () => import('@features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'acesso-negado',
    title: 'Acesso negado | TechAgenda',
    loadComponent: () =>
      import('@features/auth/acesso-negado/acesso-negado').then((m) => m.AcessoNegado),
  },
  {
    path: 'admin',
    canMatch: [perfilGuard('admin')],
    loadChildren: () => import('@features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  {
    path: '**',
    title: 'Página não encontrada | TechAgenda',
    loadComponent: () =>
      import('@features/nao-encontrada/nao-encontrada').then((m) => m.NaoEncontrada),
  },
];
