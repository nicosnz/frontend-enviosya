import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Envio } from '../../shared/interfaces/envio.interface';
import { map, Observable } from 'rxjs';
import { Repartidor } from '../../shared/interfaces/repartidor.interface';
const baseURL = "http://localhost:8080/api";

@Injectable({providedIn: 'root'})
export class RepartidorService {
    private http = inject(HttpClient);

    getEnviosAsignados(): Observable<Envio[]> {
        let correo = localStorage.getItem("token");
        return this.http.get<Envio[]>(`${baseURL}/repartidor/mis-envios-asignados/${correo}`).pipe(
            map(envios => envios.filter(envio =>
            envio.estadoEnvio?.nombreEstado !== "Envio entregado"
            ))
        );
    }
    getEnviosCompletados(): Observable<Envio[]> {
        let correo = localStorage.getItem("token");
        return this.http.get<Envio[]>(`${baseURL}/repartidor/mis-envios-asignados/${correo}`).pipe(
            map(envios => envios.filter(envio =>
            envio.estadoEnvio?.nombreEstado === "Envio entregado"
            ))
        );
    }

     marcarEnvioEnTransito(id: string): Observable<Envio> {
        return this.http.patch<Envio>(`${baseURL}/marcar-envio-en-transito/${id}`, {});
    }
     marcarEnvioCompletado(id: string): Observable<Envio> {
        return this.http.patch<Envio>(`${baseURL}/marcar-envio-completado/${id}`, {});
    }
    getUser(){
        let correo = localStorage.getItem("token");
        return this.http.post<Repartidor>(`${baseURL}/obtener-usuario?correo=${correo}`,{})
    }
}