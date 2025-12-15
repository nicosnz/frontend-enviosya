import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../auth/auth.service';

@Component({
  selector: 'app-envios-clientes',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './envios-clientes.html',
  
})
export class EnviosClientes {
  authService = inject(AuthService);

  isLogout = signal(false)
  logout(): void {
    this.isLogout.set(true);
    setTimeout(() => {
      this.isLogout.set(false);
      this.authService.cerrarSesion();
    },1000);
  }
}
