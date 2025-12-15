import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Cliente } from '../shared/interfaces/cliente.interface';
import { Repartidor } from '../shared/interfaces/repartidor.interface';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { Router } from '@angular/router';

const baseURL = "http://localhost:8080/api"
@Injectable({providedIn: 'root'})

export class AuthService {
    private http = inject(HttpClient);
    private router = inject(Router);
    login(correo:string,password:string){
        return this.http.post<Cliente|Repartidor>(`${baseURL}/login`,{
            correo,
            password
        }).pipe(
            tap((resp) => {
                localStorage.setItem('token',resp.correo)
            }),
            
        )
    }
    cerrarSesion(){
        localStorage.removeItem('token');
        this.router.navigateByUrl('/auth');

    }
    getUser(){
        let correo = localStorage.getItem("token");
        return this.http.post<Cliente>(`${baseURL}/obtener-usuario`,{
            correo,
        })
    }
}