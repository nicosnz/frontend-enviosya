import { Component, inject, signal, computed } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-estadisticas',
  imports: [],
  templateUrl: './estadisticas.html',
})
export class Estadisticas {
  private adminService = inject(AdminService);
  enviosResource = rxResource({
    params:()=>({}),
    stream:({params})=>{

      return this.adminService.getEnviosPorDepartamento();
      
    }

  })

  departamentosList = computed(() => {
    const data = this.enviosResource.value();
    if (!data) return [];
    return Object.entries(data).map(([nombre, valor]) => ({ nombre, valor })).sort((a, b) => b.valor - a.valor);
  });

  totalEnvios = computed(() => {
    const data = this.enviosResource.value();
    if (!data) return 0;
    return Object.values(data).reduce((sum, val) => sum + val, 0);
  });

  maxDepartamento = computed(() => {
    const list = this.departamentosList();
    return list.length > 0 ? list[0] : null;
  });

  minDepartamento = computed(() => {
    const list = this.departamentosList();
    return list.length > 0 ? list[list.length - 1] : null;
  });

  calcularPorcentaje(valor: number): number {
    const total = this.totalEnvios();
    if (total === 0) return 0;
    return Math.round((valor / total) * 100);
  }
}
