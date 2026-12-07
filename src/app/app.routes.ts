// Mapa de rotas. Cada página é baixada só quando necessária (lazy loading).
import { Routes } from '@angular/router';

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
    path: '**',
    title: 'Página não encontrada | TechAgenda',
    loadComponent: () =>
      import('@features/nao-encontrada/nao-encontrada').then((m) => m.NaoEncontrada),
  },
];
