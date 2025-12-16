import { Component, computed, inject } from '@angular/core';
import { OperadorService } from '../../services/operador.service';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-repartidores',
  imports: [],
  templateUrl: './repartidores.html',
})
export class Repartidores {
  private operadorService = inject(OperadorService);
  repartidoresResource = rxResource({
  params: () => ({}),
  stream: ({ params }) => {
      return this.operadorService.getRepartidores()
    }
  });
 
  // Computed para repartidores disponibles
  repartidoresDisponibles = computed(() =>
    (this.repartidoresResource.value() ?? []).filter(r => r.estaDisponible)
  );

  // Computed para repartidores NO disponibles
  repartidoresNoDisponibles = computed(() =>
    (this.repartidoresResource.value() ?? []).filter(r => !r.estaDisponible)
  );
}
