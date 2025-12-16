import { Component, inject, signal, computed } from '@angular/core';
import { OperadorService } from '../../../operador-dashboard/services/operador.service';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-envios',
  imports: [],
  templateUrl: './envios.html',
})
export class Envios {
  private operadorService = inject(OperadorService);
  enviosResource = rxResource({
    params:()=>({}),
    stream:({params})=>{

      return this.operadorService.getRepartidores();
      
    }

  })

  searchTerm = signal('');

  enviosFlat = computed(() => {
    const reps = this.enviosResource.value() ?? [];
    const list: Array<{ env: any; repNombre: string }> = [];
    for (const rep of reps) {
      const repName = rep.nombre ?? '-';
      const envs = rep.enviosAsignados ?? [];
      for (const env of envs) {
        list.push({ env, repNombre: repName });
      }
    }
    return list;
  });

  filteredEnvios = computed(() => {
    const q = this.searchTerm().trim().toLowerCase();
    if (!q) return this.enviosFlat();
    return this.enviosFlat().filter(item => (item.env.id ?? '').toLowerCase().includes(q));
  });

  setSearch(value: string) {
    this.searchTerm.set(value ?? '');
  }
}
