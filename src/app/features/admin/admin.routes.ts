import { Routes } from '@angular/router';

const formulario = () =>
  import('./formulario-evento/formulario-evento').then((m) => m.FormularioEvento);

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    title: 'Admin | TechAgenda',
    loadComponent: () => import('./painel-admin/painel-admin').then((m) => m.PainelAdmin),
  },
  { path: 'eventos/novo', title: 'Novo evento | TechAgenda', loadComponent: formulario },
  { path: 'eventos/:id/editar', title: 'Editar evento | TechAgenda', loadComponent: formulario },
];
