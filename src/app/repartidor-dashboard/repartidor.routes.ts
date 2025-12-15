import { Routes } from "@angular/router";
import { EnviosPage } from "./layouts/envios-page/envios-page";
import { MisEnviosAsignados } from "./pages/mis-envios-asignados/mis-envios-asignados";
import { MisEnviosCompletados } from "./pages/mis-envios-completados/mis-envios-completados";

export const repartidorRoutes:Routes = [
    {
        path:'',
        component:EnviosPage,
        children: [
            {
                path:'',
                component:MisEnviosAsignados
            },
            {
                path:'envios-completados',
                component:MisEnviosCompletados
            },
            {
                path:'**',
                redirectTo:''
            }
        ]

    }
]

export default repartidorRoutes;