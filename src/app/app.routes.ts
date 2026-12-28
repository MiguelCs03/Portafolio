import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/portfolio/portfolio').then((m) => m.Portfolio),
    title: 'Miguel Cesary | Full Stack Developer — Backend, Microservicios & Cloud',
  },
  {
    // Cambia "admin" por la ruta privada que prefieras (ej. "panel-mcs").
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin').then((m) => m.Admin),
    title: 'Panel de estadísticas | MACS',
  },
  {
    // Versión anterior conservada temporalmente para comparación visual.
    path: 'legacy',
    loadComponent: () =>
      import('./pages/legacy-portfolio/legacy-portfolio').then((m) => m.LegacyPortfolio),
    title: 'Portafolio anterior (Legacy) | Miguel Cesary',
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
    title: '404 | Miguel Cesary',
  },
];
