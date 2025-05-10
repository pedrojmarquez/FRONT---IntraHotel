import {AfterViewInit, Component, ElementRef, OnInit, ViewChild, ViewEncapsulation} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Clientes} from "../../../models/clientes";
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


  constructor(private formBuilder: FormBuilder) {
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
}
