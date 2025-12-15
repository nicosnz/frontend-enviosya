import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OperadorService } from '../../services/operador.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { UpperCasePipe } from '@angular/common';
import { tap } from 'rxjs';

@Component({
  selector: 'app-envios-entregados',
  imports: [RouterLink,UpperCasePipe],
  templateUrl: './envios-entregados.html',
})
export class EnviosEntregados {
  private operadorService = inject(OperadorService);
  
  enviosResource = rxResource({
  params: () => ({}),
  stream: ({ params }) => {
    return this.operadorService.getEnviosRepartidoresEntregados().pipe(
      tap(envios => console.log("Respuesta de enviosRepartidoresEntregados:", envios))
    );
  }
});
  totalEntregados = computed(() => {
    const lista = this.enviosResource.value() ?? [];
    return lista.reduce((acc, cur) => acc + (cur.enviosAsignados?.length ?? 0), 0);
  });
  totalIngresosCompletados = computed(() => {
    const repartidores = this.enviosResource.value() ?? [];

    const total = repartidores.reduce((accRepartidor, repartidor) => {
      const subtotal = repartidor.enviosAsignados.reduce((accEnvio, envio) => {
        if (envio.estadoEnvio?.nombreEstado === "Envio entregado") {
          return accEnvio + (envio.precioTotal ?? 0);
        }
        return accEnvio;
      }, 0);

      return accRepartidor + subtotal;
    }, 0);

    return (total * 0.90).toFixed(2);
  });
}
