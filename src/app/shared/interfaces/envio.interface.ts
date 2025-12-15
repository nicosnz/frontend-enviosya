import { Cliente } from "./cliente.interface";

export interface Envio {
    origenEnvio:   string;
    precioTotal:   number;
    tipoPaquete:   TipoPaquete;
    clienteOrigen:Cliente;
    clienteDestino:Cliente;
    id:            string;
    ciudadDestino: string;
    estadoEnvio:   EstadoEnvio;
    fechaEnvio:    Date;
}

export interface EstadoEnvio {
    nombreEstado: string;
}

export interface TipoPaquete {
    tipo:        string;
    peso:        number;
    descripcion: string;
    tarifaFija:  number;
}

