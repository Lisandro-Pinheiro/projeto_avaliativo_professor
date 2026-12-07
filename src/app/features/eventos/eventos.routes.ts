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
];
