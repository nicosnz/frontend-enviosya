import { Routes } from "@angular/router";
import { EnviosClientes } from "./layouts/envios-clientes/envios-clientes";
import { InformacionEnvio } from "./pages/informacion-envio/informacion-envio";
import { EnviosNoAsignados } from "./pages/envios-no-asignados/envios-no-asignados";
import { EnviosAsignados } from "./pages/envios-asignados/envios-asignados";
import { EnviosEntregados } from "./pages/envios-entregados/envios-entregados";
import { Repartidores } from "./pages/repartidores/repartidores";


export const operadorRoutes:Routes = [
    {
        path:'',
        component:EnviosClientes,
        children: [
           {
            path:'envios-no-asignados',
            component:EnviosNoAsignados
           },
           {
            path:'envios-asignados',
            component:EnviosAsignados
           },
           {
            path:'envios-entregados',
            component:EnviosEntregados
           },
           {
            path:'envio/:idEnvio',
            component:InformacionEnvio
           },
           {
            path:'repartidores',
            component:Repartidores
           },
           {
            path:'**',
            redirectTo:'envios-no-asignados'
           }
        ]
    },
    {
        path:'**',
        redirectTo:''
    }
    
    

    
]

export default operadorRoutes;