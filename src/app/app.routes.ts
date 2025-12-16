import { Routes } from '@angular/router';
import { LoginPage } from './auth/pages/login-page/login-page';


export const routes: Routes = [
    {
        path:'operador',
        loadChildren:() => import('./operador-dashboard/operador.routes')
    },
    {
        path:'cliente',
        loadChildren:() => import('./cliente-dashboard/cliente.routes')
    },
    {
        path:'repartidor',
        loadChildren:() => import('./repartidor-dashboard/repartidor.routes')
    },
    {
        path:'admin',
        loadChildren:() => import('./admin-dashboard/admin.routes')
    },
    {
        path:'auth',
        component:LoginPage
    },
    {
        path:'**',
        redirectTo:'auth'
    }



];
