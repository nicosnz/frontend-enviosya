import { Envio } from "./envio.interface";

export interface Repartidor {
    
    enviosAsignados: Envio[];
    nombre:          string;
    correo:          string;
    password:        string;
    id:              string;
    rol:             string;
    estaDisponible:  boolean;
}
