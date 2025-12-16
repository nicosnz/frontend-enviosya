import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Envio } from '../../shared/interfaces/envio.interface';
import { Repartidor } from '../../shared/interfaces/repartidor.interface';
import { catchError, map, Observable, of, tap } from 'rxjs';

const baseURL = "http://localhost:8080/api";
@Injectable({providedIn: 'root'})
export class OperadorService {
    private http = inject(HttpClient);
    
    getEnviosNoAsignados(){
        return this.http.get<Envio[]>(`${baseURL}/operador/mis-envios-no-asignados`)
    }
    
    getEnviosRepartidoresNoEntregados(): Observable<Repartidor[]> {
        return this.http.get<Repartidor[]>(`${baseURL}/operador/envios-repartidores`).pipe(
            tap(resp => console.log('Resp repartidores (no entregados):', resp)),

            map((repartidores: Repartidor[] | null) => (repartidores ?? []).map(repartidor => ({
            ...repartidor,
            enviosAsignados: (repartidor.enviosAsignados ?? []).filter(envio => {
                const nombre = envio.estadoEnvio?.nombreEstado;
                return (nombre ?? '').toLowerCase() !== 'envio entregado';
            })
            }))),

            catchError(err => {
            console.error('Error en NoEntregados:', err);
            return of<Repartidor[]>([]);
            })
        );
    }
    getEnviosRepartidoresAsignados(): Observable<Repartidor[]> {
        return this.http.get<Repartidor[]>(`${baseURL}/operador/mis-envios-asignados`).pipe(
            tap(resp => console.log('Resp repartidores (no entregados):', resp)),

            map((repartidores: Repartidor[] | null) => (repartidores ?? []).map(repartidor => ({
            ...repartidor,
            enviosAsignados: (repartidor.enviosAsignados ?? []).filter(envio => {
                const nombre = envio.estadoEnvio?.nombreEstado;
                return (nombre ?? '').toLowerCase() !== 'envio entregado';
            })
            }))),

            catchError(err => {
            console.error('Error en NoEntregados:', err);
            return of<Repartidor[]>([]);
            })
        );
    }
    getEnviosRepartidoresTransito(): Observable<Repartidor[]> {
        return this.http.get<Repartidor[]>(`${baseURL}/operador/mis-envios-transito`).pipe(
            tap(resp => console.log('Resp repartidores (no entregados):', resp)),

            map((repartidores: Repartidor[] | null) => (repartidores ?? []).map(repartidor => ({
            ...repartidor,
            enviosAsignados: (repartidor.enviosAsignados ?? []).filter(envio => {
                const nombre = envio.estadoEnvio?.nombreEstado;
                return (nombre ?? '').toLowerCase() !== 'envio entregado';
            })
            }))),

            catchError(err => {
            console.error('Error en NoEntregados:', err);
            return of<Repartidor[]>([]);
            })
        );
    }
    getEnviosRepartidoresEntregados(): Observable<Repartidor[]> {
        return this.http.get<Repartidor[]>(`${baseURL}/operador/mis-envios-completados`).pipe(
            map((repartidores: Repartidor[] | null) => (repartidores ?? []).map(repartidor => ({
            ...repartidor,
            enviosAsignados: (repartidor.enviosAsignados ?? []).filter(envio => {
                const nombre = envio.estadoEnvio?.nombreEstado?.trim().toLowerCase();
                return nombre === 'envio entregado';
            })
            })))
        );
    }


    getRepartidores():Observable<Repartidor[]>{
        return this.http.get<Repartidor[]>(`${baseURL}/operador/mis-repartidores`)
    }
    asignarRepartidor(envioId: string, repartidor: Repartidor) {
        return this.http.patch<Envio>(`${baseURL}/${envioId}`, repartidor);
    }

}