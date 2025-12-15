import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../auth/auth.service';
import { RepartidorService } from '../../services/repartidor.service';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-envios-page',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './envios-page.html',
})
export class EnviosPage {
  private authService = inject(AuthService);
  private repartidorService = inject(RepartidorService);
  repartidor = rxResource({
    params:()=>({}),
    stream:({params})=>{

      return this.repartidorService.getUser();
      
    }

  })
  isLogout = signal(false)
  logout(): void {
    this.isLogout.set(true);
    setTimeout(() => {
      this.isLogout.set(false);
      this.authService.cerrarSesion();
    },1000);
  }
}
