import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OperadorService } from '../../../operador-dashboard/services/operador.service';
import { Envio } from '../../../shared/interfaces/envio.interface';
import { Repartidor } from '../../../shared/interfaces/repartidor.interface';
import { forkJoin, map } from 'rxjs';

export type EnvioWithEstado = Envio & { estadoLabel: 'Pendiente' | 'En tránsito' | 'Completado' };

@Component({
  selector: 'app-overview',
  imports: [CommonModule],
  templateUrl: './overview.html'
})
export class Overview {
  loading = signal(false);
  envios = signal<EnvioWithEstado[]>([]);
  pendientes = signal(0);
  enTransito = signal(0);
  completados = signal(0);
  porcentaje = signal<string>('...');

  startDate = signal<string | null>(null);
  endDate = signal<string | null>(null);

  private operadorService = inject(OperadorService);

  private allEnvios: EnvioWithEstado[] = [];

  constructor() {
    this.loadOverview();
  }

  loadOverview() {
    this.loading.set(true);

    const noAsignados$ = this.operadorService.getEnviosNoAsignados();
    const enTransitoByRepartidor$ = this.operadorService.getEnviosRepartidoresNoEntregados();
    const entregadosByRepartidor$ = this.operadorService.getEnviosRepartidoresEntregados();

    forkJoin({
      noAsignados: noAsignados$,
      enTransitoByRepartidor: enTransitoByRepartidor$,
      entregadosByRepartidor: entregadosByRepartidor$
    }).pipe(
      map(({ noAsignados, enTransitoByRepartidor, entregadosByRepartidor }) => {
        const pendientesList: EnvioWithEstado[] = (noAsignados ?? []).map((e: Envio) => ({ ...e, estadoLabel: 'Pendiente' }));
        const enTransitoList: EnvioWithEstado[] = (enTransitoByRepartidor ?? ([] as Repartidor[])).flatMap((r: Repartidor) => (r.enviosAsignados ?? []).map((e: Envio) => ({ ...e, estadoLabel: 'En tránsito' })));
        const entregadosList: EnvioWithEstado[] = (entregadosByRepartidor ?? ([] as Repartidor[])).flatMap((r: Repartidor) => (r.enviosAsignados ?? []).map((e: Envio) => ({ ...e, estadoLabel: 'Completado' })));

        const mapEnvios = new Map<string, EnvioWithEstado>();
        [...pendientesList, ...enTransitoList, ...entregadosList].forEach(e => mapEnvios.set((e.id ?? e['id']) as string, e));

        const merged = Array.from(mapEnvios.values()).sort((a, b) => (a.fechaEnvio && b.fechaEnvio) ? (new Date(b.fechaEnvio).getTime() - new Date(a.fechaEnvio).getTime()) : 0);

        return { merged };
      })
    ).subscribe(({ merged }) => {
      this.allEnvios = merged;
      this.applyDateFilter();
      this.loading.set(false);
    }, err => {
      console.error('Error cargando overview', err);
      this.loading.set(false);
      this.porcentaje.set('N/A');
    });
  }

  applyDateFilter() {
    const start = this.startDate() ? new Date(this.startDate() as string) : null;
    const end = this.endDate() ? new Date(this.endDate() as string) : null;

    const startTs = start ? new Date(start.getFullYear(), start.getMonth(), start.getDate(), 0, 0, 0, 0).getTime() : null;
    const endTs = end ? new Date(end.getFullYear(), end.getMonth(), end.getDate(), 23, 59, 59, 999).getTime() : null;

    const filtered = this.allEnvios.filter(e => {
      if (!e.fechaEnvio) return false;
      const t = new Date(e.fechaEnvio).getTime();
      if (startTs !== null && t < startTs) return false;
      if (endTs !== null && t > endTs) return false;
      return true;
    });

    const pendientes = filtered.filter(e => e.estadoLabel === 'Pendiente').length;
    const enTransito = filtered.filter(e => e.estadoLabel === 'En tránsito').length;
    const completados = filtered.filter(e => e.estadoLabel === 'Completado').length;
    const total = pendientes + enTransito + completados;
    const pct = total === 0 ? 0 : Math.round((completados / total) * 100);

    this.envios.set(filtered);
    this.pendientes.set(pendientes);
    this.enTransito.set(enTransito);
    this.completados.set(completados);
    this.porcentaje.set(`${pct}%`);
  }

  onStartDateChange(value: string) {
    this.startDate.set(value ? value : null);
  }

  onEndDateChange(value: string) {
    this.endDate.set(value ? value : null);
  }

  clearDates() {
    this.startDate.set(null);
    this.endDate.set(null);
    this.applyDateFilter();
  }

  estadoBadgeClass(estado: EnvioWithEstado['estadoLabel']) {
    switch (estado) {
      case 'Completado': return 'bg-emerald-500 text-white';
      case 'En tránsito': return 'bg-amber-400 text-slate-900';
      default: return 'bg-slate-600 text-white';
    }
  }
}
