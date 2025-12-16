import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OperadorService } from '../../services/operador.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { TitleCasePipe, UpperCasePipe } from '@angular/common';
import { map, tap } from 'rxjs';
import { Repartidor } from '../../../shared/interfaces/repartidor.interface';
import { Envio } from '../../../shared/interfaces/envio.interface';

@Component({
  selector: 'app-envios-no-asignados',
  imports: [RouterLink,TitleCasePipe,UpperCasePipe],
  templateUrl: './envios-no-asignados.html',
})
export class EnviosNoAsignados {
  private operadorService = inject(OperadorService);
  mostrarModal = false;
  repartidorSeleccionado = signal<Repartidor | null>(null);
  idEnvio = signal<string|null>(null)
  enviosResource = rxResource({
  params: () => ({}),
  stream: ({ params }) => {
      return this.operadorService.getEnviosNoAsignados().pipe(
        map((envios: Envio[] | null) => (envios ?? []).filter(envio =>
          envio.estadoEnvio?.nombreEstado === "Envio Creado"
        ))
      );
    }
  });

  
  
  repartidoresResource = rxResource({
    params: () => ({}),
      stream: ({ params }) => {
        return this.operadorService.getRepartidores().pipe(
          map((repartidores: Repartidor[]) => repartidores.filter(r => r.estaDisponible === true)),
        );
      }
  });


  asignarRepartidor(){
    this.operadorService.asignarRepartidor(this.idEnvio()!,this.repartidorSeleccionado()!).subscribe((resp) => console.log(resp));
  }

}
