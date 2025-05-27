import {AfterViewInit, Component, ElementRef, OnInit, ViewChild, ViewEncapsulation} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Clientes} from "../../../models/clientes";
import {ClientesService} from "../../../services/clientes.service";
declare var bootstrap: any;


@Component({
  selector: 'app-check-in',
  templateUrl: './check-in.component.html',
  styleUrls: ['./check-in.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class CheckInComponent implements AfterViewInit,OnInit {

  @ViewChild('modalCheckin') modalElement!: ElementRef;
  modal: any;
  checkInForm: FormGroup;
  cliente: Clientes;
  existente: boolean = false;


  constructor(private formBuilder: FormBuilder,
              private clientesService: ClientesService) {
  }

  ngOnInit(): void {

    this.crearFormulario();
  }


  ngAfterViewInit(): void {

    if (this.modalElement?.nativeElement) {
      this.modal = new bootstrap.Modal(this.modalElement.nativeElement);
    }
  }


  guardarCliente() {

    if(this.checkInForm.invalid){
      this.checkInForm.markAllAsTouched();
    }else{
      this.cliente = {
        ...this.checkInForm.value,
      }
      this.cerrarModal();
    }
    console.log(this.cliente);

  }


  cerrarModal() {
    if (this.modal) {
      this.modal.hide();
    }
  }


  private crearFormulario() {
    this.checkInForm = this.formBuilder.group({
      nombre: ['', Validators.required],
      apellidos: ['', Validators.required],
      dni: ['', Validators.required],
      telefono: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      direccion: ['']
    })
  }

  validadorGenerico(campo: string) {
    return this.checkInForm.get(campo)?.invalid && this.checkInForm.get(campo)?.touched;
  }

  comprobarExistenciaDni($event: Event) {

    const dni = (event.target as HTMLInputElement).value;
    this.clientesService.getClienteByDni(dni).subscribe({
      next: (data) => {
        this.existente = true;
        this.cliente = data;
        console.log(this.cliente);
        this.checkInForm.get('nombre')?.setValue(this.cliente.nombre);
        this.checkInForm.get('apellidos')?.setValue(this.cliente.apellidos);
        this.checkInForm.get('telefono')?.setValue(this.cliente.telefono);
        this.checkInForm.get('email')?.setValue(this.cliente.email);
        this.checkInForm.get('direccion')?.setValue(this.cliente.direccion);
      },
      error: (error) => {
        console.log(error);
        this.existente = false;
      }
    })

  }

  resetearModal() {
    this.checkInForm.reset();
    this.existente = false;
  }
}
