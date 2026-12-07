import { Routes } from '@angular/router';

export const EVENTOS_ROUTES: Routes = [
  {
    path: '',
    title: 'Eventos | TechAgenda',
    loadComponent: () => import('./lista-eventos/lista-eventos').then((m) => m.ListaEventos),
  },
  {
    path: ':id',
    title: 'Evento | TechAgenda',
    loadComponent: () => import('./detalhe-evento/detalhe-evento').then((m) => m.DetalheEvento),
  },
  {
    path: ':id/inscricao',
    title: 'Inscrição | TechAgenda',
    canActivate: [() => import('@core/auth/auth-guard').then((m) => m.authGuard)],
    loadComponent: () =>
      import('./inscricao-evento/inscricao-evento').then((m) => m.InscricaoEvento),
  },
];
