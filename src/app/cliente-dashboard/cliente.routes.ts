import { Routes } from "@angular/router";
import { HomePage } from "./pages/home-page/home-page";
import { RegistroEnvioPage } from "./pages/registro-envio-page/registro-envio-page";

export const clienteRoutes:Routes = [
    {
        path:'',
        component:HomePage
    },
    {
        path:'registro-envio',
        component:RegistroEnvioPage
    },
    {
        path:'**',
        redirectTo:''
    },
    
]
export default clienteRoutes;