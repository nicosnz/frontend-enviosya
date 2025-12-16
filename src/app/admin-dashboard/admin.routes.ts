import { Routes } from "@angular/router";
import { AdminLayout } from "./layouts/admin-layout/admin-layout";
import { Overview } from "./pages/overview/overview";
import { Estadisticas } from "./pages/estadisticas/estadisticas";
import { Envios } from "./pages/envios/envios";

export const adminRoutes: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      {
        path: 'overview',
        component: Overview
      },
      {
        path: 'estadisticas',
        component: Estadisticas
      },
      {
        path: 'envios',
        component: Envios
      },
      {
        path: '',
        redirectTo: 'overview',
        pathMatch: 'full'
      },
      {
        path: '**',
        redirectTo: 'overview'
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];

export default adminRoutes;
