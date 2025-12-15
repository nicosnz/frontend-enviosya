import { Cliente } from "./cliente.interface";
import { Paquete } from "./paquete.interface";

export interface EnvioRequest{
    ciudadOrigen:string;
    ciudadDestino:string
    clienteOrigen:Cliente
    clienteDestino:Cliente
    tipoPaquete:Paquete

}