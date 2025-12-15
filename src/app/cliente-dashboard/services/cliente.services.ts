import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { EnvioRequest } from '../../shared/interfaces/envio-request.interface';
import { Paquete } from '../../shared/interfaces/paquete.interface';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { Cliente } from '../../shared/interfaces/cliente.interface';
import { Repartidor } from '../../shared/interfaces/repartidor.interface';

const baseURL = "http://localhost:8080/api"


@Injectable({providedIn: 'root'})
export class ClienteService {
    private http = inject(HttpClient);
    precioBase = signal(0);
    precioPaquete = signal(0);
    postEnvio(nuevoEnvio:EnvioRequest):Observable<boolean>{
        return this.http.post(`${baseURL}`,{
            ciudadOrigen:nuevoEnvio.ciudadOrigen,
            ciudadDestino:nuevoEnvio.ciudadDestino,
            clienteOrigen:nuevoEnvio.clienteOrigen,
            clienteDestino:nuevoEnvio.clienteDestino,
            tipoPaquete:nuevoEnvio.tipoPaquete
        }).pipe(
            map(() => true),
            catchError((error:any) => {
                return of(false);
            })
        )
    }

    getPrecioDistancia(ciudadDestino: string) {
        return this.http.get<number>(`${baseURL}/cotizar/distancia`, {
            params: { ciudadDestino }
        }).pipe(
            tap(resp => {
                this.precioBase.set(resp)
            })
        );
    }


    getPrecioPaquete(paquete:Paquete){
        return this.http.post<number>(`${baseURL}/cotizar/paquete`,paquete).pipe(
            tap(resp => {
                this.precioPaquete.set(resp)
            })
        )
    }
    getUser(){
            let correo = localStorage.getItem("token");
            return this.http.post<Cliente>(`${baseURL}/obtener-usuario?correo=${correo}`,{})
    }
   
}