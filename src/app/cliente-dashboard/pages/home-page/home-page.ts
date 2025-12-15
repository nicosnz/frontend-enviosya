import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/auth.service';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.html',
})
export class HomePage {
  private auth = inject(AuthService);
  isLogout = signal(false)
  logout(): void {
    this.isLogout.set(true);
    setTimeout(() => {
      this.isLogout.set(false);
      this.auth.cerrarSesion();
    },1000);
  }

}
