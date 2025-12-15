import { Component, computed, inject } from '@angular/core';
import { RepartidorService } from '../../services/repartidor.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';

@Component({
  selector: 'app-mis-envios-completados',
  imports: [],
  templateUrl: './mis-envios-completados.html',
})
export class MisEnviosCompletados {
  private repartidorService = inject(RepartidorService);
  enviosResource = rxResource({
    params: () => ({}),
    stream: ({ params }) => {
      return this.repartidorService.getEnviosCompletados()
    }


  });
   totalPrecioConComision = computed(() => {
    const lista = this.enviosResource.value() ?? [];

    const total = lista.reduce((acc, envio) => acc + (envio.precioTotal ?? 0), 0);

    return (total * 0.10).toFixed(2);
  });

  noEnvios = computed(() => {
    const lista = this.enviosResource.value() ?? [];
    return lista.length === 0;
  });


}
