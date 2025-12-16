import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, of, tap } from 'rxjs';

const baseURL = "http://localhost:8080/api"

@Injectable({providedIn: 'root'})
export class AdminService {
    private http = inject(HttpClient);

    getEnviosPorDepartamento(): Observable<Record<string, number>> {
        return this.http.get<Record<string, number>>(`${baseURL}/envios-por-departamento`).pipe(
        tap(resp => console.log('Resumen envíos por departamento:', resp)),
        catchError(err => {
            console.error('Error en envíos por departamento:', err);
            return of({});
        })
    );
  }

}