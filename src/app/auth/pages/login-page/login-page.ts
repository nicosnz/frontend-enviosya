import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.html',
  
})
export class LoginPage {
  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  hasCreated = signal(false);
  hasError = signal(false);
  loginForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  onSubmit(){
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }
    this.authService.login(this.loginForm.get("email")?.value!,this.loginForm.get("password")?.value!).subscribe((isValid) =>{
        if(isValid){
          this.hasCreated.set(true);
          setTimeout(() => {
            this.hasCreated.set(false);
            if(isValid.rol === "Cliente"){
              this.router.navigateByUrl("/cliente");

            }
            else if(isValid.rol === "Operador"){
              this.router.navigateByUrl("/operador");

            }
            else if(isValid.rol === "Repartidor"){
              this.router.navigateByUrl("/repartidor");

            }
            else if(isValid.rol === "Admin"){
              this.router.navigateByUrl("/admin");

            }
          },1000);

          return;
        }
        this.hasError.set(true);
          setTimeout(() => {
            this.hasError.set(false);
          },1000);
        
          return;

    });

  }
}
