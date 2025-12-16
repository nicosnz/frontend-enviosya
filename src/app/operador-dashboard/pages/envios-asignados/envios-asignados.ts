import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OperadorService } from '../../services/operador.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-envios-asignados',
  imports: [RouterLink,UpperCasePipe],
  templateUrl: './envios-asignados.html',
})
export class EnviosAsignados {
  private operadorService = inject(OperadorService);
  
  enviosEnTransito = computed(() => {
    const lista = this.enviosTransitoResource.value() ?? [];

    const listaEnvios = lista.filter(envio => envio.enviosAsignados);

    return listaEnvios.filter(envio =>
      envio.enviosAsignados.some(envio2 =>
        envio2.estadoEnvio.nombreEstado === "Envio en tránsito"
      )
    );
  });



  enviosPendientes = computed(() => {
    const lista = this.enviosPendientesResource.value() ?? [];

    const listaEnvios = lista.filter(envio => envio.enviosAsignados);

    return listaEnvios.filter(envio =>
      envio.enviosAsignados.some(envio2 =>
        envio2.estadoEnvio.nombreEstado === "Envio Asignado a un Repartidor"
      )
    );
  });

  cantidadEnTransito = computed(() => this.enviosEnTransito().length);
  cantidadPendientes = computed(() => this.enviosPendientes().length);
  totalAsignados = computed(() => {
    const lista = this.enviosResource.value() ?? [];
    return lista.reduce((acc, cur) => acc + (cur.enviosAsignados?.length ?? 0), 0);
  });
  enviosResource = rxResource({
    params:()=>({}),
    stream:({params})=>{

      return this.operadorService.getEnviosRepartidoresNoEntregados();
      
    }

  })
  enviosPendientesResource = rxResource({
    params:()=>({}),
    stream:({params})=>{

      return this.operadorService.getEnviosRepartidoresAsignados();
      
    }

  })
  enviosTransitoResource = rxResource({
    params:()=>({}),
    stream:({params})=>{

      return this.operadorService.getEnviosRepartidoresTransito();
      
    }

  })
}
