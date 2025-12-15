import { Component, computed, inject, signal } from '@angular/core';
import { RepartidorService } from '../../services/repartidor.service';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-mis-envios-asignados',
  imports: [],
  templateUrl: './mis-envios-asignados.html',
})
export class MisEnviosAsignados {
  private repartidorService = inject(RepartidorService);
  estaEnTransito = signal(false);
  estaEntregado = signal(false);
  enviosResource = rxResource({
    params:()=>({}),
    stream:({params})=>{
      return this.repartidorService.getEnviosAsignados();
      
    }

  })
  enviosPendientes = computed(() => {
    const lista = this.enviosResource.value() ?? [];
    return lista.filter(envio => envio.estadoEnvio.nombreEstado === "Envio Asignado a un Repartidor");
  });

  cantidadPendientes = computed(() => this.enviosPendientes().length);
  enviosEnCamino = computed(() => {
    const lista = this.enviosResource.value() ?? [];
    return lista.filter(envio => envio.estadoEnvio.nombreEstado === "Envio en tránsito");
  });

  cantidadenCamino = computed(() => this.enviosEnCamino().length);

  noEnvios = computed(() => {
    const lista = this.enviosResource.value() ?? [];
    return (lista.length === 0);
  });


  marcarEnvioEnTransito(id:string){
    this.repartidorService.marcarEnvioEnTransito(id).subscribe((resp) => {
      if(resp){
        this.estaEnTransito.set(true);
          setTimeout(() => {
            this.estaEnTransito.set(false);
            window.location.reload();
          },2000);
      }
    });
  }
  marcarEnvioCompletado(id:string){
    this.repartidorService.marcarEnvioCompletado(id).subscribe((resp) => {
      if(resp){
        this.estaEntregado.set(true);
          setTimeout(() => {
            this.estaEntregado.set(false);
            window.location.reload();
          },2000);
      }
    });
  }
}
