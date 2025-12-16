import { Cliente } from './../../../shared/interfaces/cliente.interface';
import { EnvioRequest } from './../../../shared/interfaces/envio-request.interface';
import { Paquete } from './../../../shared/interfaces/paquete.interface';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, Validators, FormBuilder, FormGroup } from '@angular/forms';
import { ClienteService } from '../../services/cliente.services';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-registro-envio-page',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './registro-envio-page.html',
})
export class RegistroEnvioPage {
  private formBuilder = inject(FormBuilder);
  hasErrorMethod = signal<boolean>(false);
  hasCreated = signal<boolean>(false);
  clienteService = inject(ClienteService);
  precioBase = signal(0)
  precioPaquete = signal(0)
  precioTotal = signal(0)
  router = inject(Router);
  paso = 1
  origenCliente = rxResource({
    params:()=>({}),
    stream:({params})=>{

      return this.clienteService.getUser();
      
    }

  })
  form:FormGroup = this.formBuilder.group({
    nombreDestinatario: ['', Validators.required],
    telefonoDestinatario: ['', [Validators.required, Validators.minLength(8)]],
    ciudadOrigen: ['', Validators.required],
    ciudadDestinatario: ['', Validators.required],
    tipoPaquete: ['', Validators.required],
    pesoPaquete: [0, [Validators.required, Validators.min(1)]],
    descripcionPaquete: ['', Validators.required],
  });

  hasError(field:string):boolean{
    return (this.form.controls[field]?.errors && this.form.controls[field]?.touched) ?? false;
  }

  getFieldError(field:string):string | null{
    const errors = this.form.controls[field]?.errors ?? {};
    for(const key of Object.keys(errors)){
      switch(key){
        case 'required':
          return 'Este campo es requerido';
        case 'minlength':
          return `Este campo debe tener al menos ${errors[key].requiredLength} caracteres`;
        case 'min':
          return `Este campo debe tener al menos ${errors[key].min} kg`;
      }
    }
    return null;
  }

  onSave(){
    if(this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }
    if(this.paso === 1){
      let ciudadDestinatario = this.form.get("ciudadDestinatario")?.value;
      this.clienteService.getPrecioDistancia(ciudadDestinatario).subscribe((resp) => this.precioBase.set(resp));
      let paquete:Paquete  = {
        tipo:this.form.get("tipoPaquete")?.value,
        peso:this.form.get("pesoPaquete")?.value,
        descripcion:this.form.get("descripcionPaquete")?.value
      }
      this.clienteService.getPrecioPaquete(paquete).subscribe((resp) => this.precioPaquete.set(resp));
     
      this.paso = 2;
      return;
    }
    let clienteDestino1:Cliente = {
      id:"CLI-002",
      nombre:this.form.get("nombreDestinatario")!.value,
      telefono:+this.form.get("telefonoDestinatario")!.value,
      rol:"Cliente",
      correo:"prueba@gmail.com",
      password:"as"
    }
    let paquete:Paquete  = {
      tipo:this.form.get("tipoPaquete")?.value,
      peso:this.form.get("pesoPaquete")?.value,
      descripcion:this.form.get("descripcionPaquete")?.value
    }
    let nuevoEnvio:EnvioRequest = {
      ciudadOrigen:this.form.get("ciudadOrigen")?.value,
      ciudadDestino:this.form.get("ciudadDestinatario")?.value,
      clienteOrigen:this.origenCliente.value()!,
      clienteDestino:clienteDestino1,
      tipoPaquete:paquete
    }
    this.clienteService.postEnvio(nuevoEnvio).subscribe(isCreated => {
      if(isCreated){
        this.hasCreated.set(true);
        setTimeout(() => {
          this.hasCreated.set(false);
          this.router.navigateByUrl("/cliente");
        },1000);

        return;
      }
    });
    
  }
}
