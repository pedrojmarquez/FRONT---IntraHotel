import {AfterViewInit, Component, ElementRef, Input, OnChanges, SimpleChanges, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Clientes} from "../../../models/clientes";
import {HabitacionesService} from "../../../services/habitaciones.service";
import {Habitacion} from "../../../models/habitacion";
import {DatePipe} from "@angular/common";
declare var bootstrap: any;

@Component({
  selector: 'app-seleccion-habitacion',
  templateUrl: './seleccion-habitacion.component.html',
  styleUrls: ['./seleccion-habitacion.component.css']
})
export class SeleccionHabitacionComponent implements AfterViewInit {

  @ViewChild('modalSelecHabitacion') modalElement!: ElementRef;
  modal: any;
  selecHabitacionForm: FormGroup;
  fechaActual = new Date();
  fechaMinSalida = new Date();
  @Input() cliente!: Clientes;
  tiposHabitaciones: string[] = [];
  habitaciones: Habitacion[] = [];
  habitacionSeleccionada: Habitacion | null = null;
  fechas: any={
    fechaEntrada: '',
    fechaSalida: ''
  };
  tipo: string = null;
  capacidad: number = null;
  serviciosAdicionales: any;
  cantidadSpa: number = 1;
  cantidadDesayuno: number = 1;
  cantidades: any={
    SPA: 0,
    Desayuno: 0,
    Parking: 0
  }

  constructor(private formBuilder: FormBuilder,
              private habitacionesService: HabitacionesService) {
    this.fechaMinSalida.setDate(this.fechaMinSalida.getDate() + 1);
    this.tiposHabitaciones = this.habitacionesService.tiposHabitaciones;
    this.crearFormulario();

    console.log(this.fechaActual.toISOString().slice(0, 16))
    this.getHabitacionesDisponibles(this.fechaActual.toISOString().slice(0, 16), this.fechaMinSalida.toISOString().slice(0, 16), this.tipo, this.capacidad);
  }


  ngAfterViewInit(): void {

    if (this.modalElement?.nativeElement) {
      this.modal = new bootstrap.Modal(this.modalElement.nativeElement);
    }
  }

  seleccionarHabitacion(event: Event) {
    console.log((event.target as HTMLSelectElement).value);
    console.log(event);
    const id = Number((event.target as HTMLSelectElement).value);
    const habitacionSeleccionada = this.habitaciones.find(h => h.idHabitacion === id);
    if (habitacionSeleccionada) {
      this.habitacionSeleccionada = habitacionSeleccionada;
    }
    console.log(this.habitacionSeleccionada);
  }

  cerrarModal() {
    if (this.modal) {
      this.modal.hide();
    }
  }


  crearFormulario() {
    this.selecHabitacionForm = this.formBuilder.group({
      fechaEntrada: [this.fechaActual],
      fechaSalida: [this.fechaMinSalida],
      tipoHabitacion: [''],
      capacidad: [''],
      habitacion: this.formBuilder.group({
        idHabitacion: ['', Validators.required]
      }),
      serviciosAdicionales: this.formBuilder.group({
        Parking: [false],
        SPA: [false],
        Desayuno: [false]
      }),
      cantidadSpa: [0],
      cantidadDesayuno: [0]
    });
  }


  getHabitacionesDisponibles(fechaEntrada, fechaSalida, tipo, capacidad) {
    this.habitacionesService.getHabitacionesDisponibles(fechaEntrada, fechaSalida, tipo, capacidad).subscribe({
      next: (response) => {
        this.habitaciones = response;
        console.log(this.habitaciones);
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  private actualizarHabitacionesDisponibles(): void {

    const [dateStrS, timeStrS] = this.selecHabitacionForm.value.fechaSalida.toLocaleString('sv-SE').split(' ');
    const [dateStrE, timeStrE] = this.selecHabitacionForm.value.fechaEntrada.toLocaleString('sv-SE').split(' ');


    const fechaEntradaISO = `${dateStrE}T${timeStrE.slice(0, 5)}`;
    const fechaSalidaISO = `${dateStrS}T${timeStrS.slice(0, 5)}`;

    console.log(fechaEntradaISO);
    console.log(fechaSalidaISO);

    this.tipo = this.selecHabitacionForm.value.tipoHabitacion;
    this.capacidad = this.selecHabitacionForm.value.capacidad;
    if (fechaEntradaISO && fechaSalidaISO) {
      this.getHabitacionesDisponibles(fechaEntradaISO, fechaSalidaISO, this.tipo, this.capacidad);
    }
  }

  validadorGenerico(campo: string) {
    return this.selecHabitacionForm.get(campo)?.invalid && this.selecHabitacionForm.get(campo)?.touched;
  }

  guardarHabitacion() {
    if(this.selecHabitacionForm.valid){
       this.fechas = {
        fechaEntrada: this.selecHabitacionForm.value.fechaEntrada,
        fechaSalida: this.selecHabitacionForm.value.fechaSalida
      }

      this.serviciosAdicionales = {
        Parking: this.selecHabitacionForm.value.serviciosAdicionales.Parking,
        SPA: this.selecHabitacionForm.value.serviciosAdicionales.SPA,
        Desayuno: this.selecHabitacionForm.value.serviciosAdicionales.Desayuno
      }

      this.cantidades = {
        SPA: this.selecHabitacionForm.value.cantidadSpa,
        Desayuno: this.selecHabitacionForm.value.cantidadDesayuno,
        Parking:0
      }

      console.log(this.fechas);
      console.log(this.habitacionSeleccionada);
      console.log(this.selecHabitacionForm.value);
      console.log(this.serviciosAdicionales)
      this.cerrarModal();
    }else {
      this.selecHabitacionForm.markAllAsTouched();
    }
  }

  buscarDisponibilidad() {
    // this.fechaMinSalida.setDate(this.selecHabitacionForm.value.fechaEntrada.getDate() + 1);
    this.fechaMinSalida = new Date(this.selecHabitacionForm.get('fechaEntrada')?.value);

    //le añadimos 1 dia
    this.fechaMinSalida.setDate(this.fechaMinSalida.getDate() + 1);
    this.selecHabitacionForm.get('fechaSalida')?.setValue(this.fechaMinSalida);
    this.actualizarHabitacionesDisponibles();
    console.log("buscando Habitaciones")
  }

  buscarDisponibilidadSalida() {
    this.fechaMinSalida = new Date(this.selecHabitacionForm.get('fechaSalida')?.value);


    this.selecHabitacionForm.get('fechaSalida')?.setValue(this.fechaMinSalida);
    this.actualizarHabitacionesDisponibles();
    console.log("buscando Habitaciones")
  }

  disminuirCantidad(servicio: string) {
    switch (servicio) {
      case 'spa':
        if(this.cantidadSpa > 0){
          this.cantidadSpa--;
          this.selecHabitacionForm.get('cantidadSpa')?.setValue(this.cantidadSpa);
        }
        break;
      case 'desayuno':
        if(this.cantidadDesayuno > 0){
          this.cantidadDesayuno--;
          this.selecHabitacionForm.get('cantidadDesayuno')?.setValue(this.cantidadDesayuno);
        }
        break;
    }

  }

  aumentarCantidad(servicio: string) {
    console.log("aaaaaaaaaaaaaaaaaa"+servicio);
    switch (servicio) {
      case 'spa':
        this.cantidadSpa++;
        this.selecHabitacionForm.get('cantidadSpa')?.setValue(this.cantidadSpa);
        break;
      case 'desayuno':
        this.cantidadDesayuno++;
        this.selecHabitacionForm.get('cantidadDesayuno')?.setValue(this.cantidadDesayuno);
        break;
    }
  }
}
