import {AfterViewInit, Component, ElementRef, Input, OnChanges, OnInit, SimpleChanges, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Clientes} from "../../../models/clientes";
import {Habitacion} from "../../../models/habitacion";
import {HabitacionesService} from "../../../services/habitaciones.service";
import {ReservasService} from "../../../services/reservas.service";
import {empty} from "rxjs";
declare var bootstrap: any;


@Component({
  selector: 'app-editar-reserva',
  templateUrl: './editar-reserva.component.html',
  styleUrls: ['./editar-reserva.component.css']
})
export class EditarReservaComponent implements OnInit,AfterViewInit, OnChanges {
  @Input() reservaSeleccionada!: any;

  @ViewChild('modalEditarReserva') modalElement!: ElementRef;
  modal: any;
  editarReservaForm: FormGroup;
  fechaEntrada : Date;
  fechaSalida: Date;
  fechaActual = new Date();
  fechaMinSalida = new Date();

  habitacionSeleccionada: Habitacion | null = null;

  serviciosAdicionales: any;
  cantidadSpa: number = 1;
  cantidadDesayuno: number = 1;
  cantidades: any={
    SPA: 0,
    Desayuno: 0,
    Parking: 0
  }

  fechaMaximaAmpliacion :Date;

  constructor(private formBuilder: FormBuilder,
              private reservasService: ReservasService) {
    this.fechaMinSalida.setDate(this.fechaMinSalida.getDate() + 1);
    this.crearFormulario();
  }

  ngOnInit(): void {

  }


  ngAfterViewInit(): void {

    if (this.modalElement?.nativeElement) {
      this.modal = new bootstrap.Modal(this.modalElement.nativeElement);
    }
  }


  cerrarModal() {
  }


  crearFormulario() {
    this.editarReservaForm = this.formBuilder.group({
      fechaEntrada: [{value: '', disabled: true}],
      fechaSalida: [''],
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

  cargarFormulario() {
    const fechaEntrada = new Date(this.reservaSeleccionada.fechaEntrada);
    const fechaSalida = new Date(this.reservaSeleccionada.fechaSalida);
    this.fechaEntrada = fechaEntrada;
    this.fechaSalida = fechaSalida;


    console.log(this.serviciosAdicionales);
    if(this.serviciosAdicionales.length > 0){

      const servicioSPA = this.serviciosAdicionales?.find(s => s.nombreServicio === 'SPA');
      const servicioDesayuno = this.serviciosAdicionales?.find(s => s.nombreServicio === 'Desayuno');
      const servicioParking = this.serviciosAdicionales?.find(s => s.nombreServicio === 'Parking');

      const cantidadSPA = servicioSPA?.cantidad || 0;
      const cantidadDesayuno = servicioDesayuno?.cantidad || 0;

      const tieneSPA = this.serviciosAdicionales?.some(s => s.nombreServicio === 'SPA') || false;
      const tieneDesayuno = this.serviciosAdicionales?.some(s => s.nombreServicio === 'Desayuno') || false;
      const tieneParking = this.serviciosAdicionales?.some(s => s.nombreServicio === 'Parking') || false;


      this.editarReservaForm.setValue({
        fechaEntrada: fechaEntrada,
        fechaSalida: fechaSalida,
        habitacion: {
          idHabitacion: this.reservaSeleccionada.habitacion.idHabitacion
        },
        serviciosAdicionales: {
          Parking: tieneParking,
          SPA: tieneSPA,
          Desayuno: tieneDesayuno
        },
        cantidadSpa: [cantidadSPA],
        cantidadDesayuno: [cantidadDesayuno]
      });
      console.log(this.editarReservaForm.value);

    }else{
      this.editarReservaForm.setValue({
        fechaEntrada: fechaEntrada,
        fechaSalida: fechaSalida,
        habitacion: {
          idHabitacion: this.reservaSeleccionada.habitacion.idHabitacion
        },
        serviciosAdicionales: {
          Parking: false,
          SPA: false,
          Desayuno: false
        },
        cantidadSpa: [0],
        cantidadDesayuno: [0]
      });
      console.log(this.editarReservaForm.value);

    }
  }




  validadorGenerico(campo: string) {
    return this.editarReservaForm.get(campo)?.invalid && this.editarReservaForm.get(campo)?.touched;
  }

  editarReserva() {
    console.log(this.editarReservaForm.value);
    if(this.editarReservaForm.valid){
      const [dateStrS, timeStrS] = this.editarReservaForm.value.fechaSalida.toLocaleString('sv-SE').split(' ');
      const fechaSalidaEditada = `${dateStrS}T${timeStrS.slice(0, 5)}`;
      let reserva = {
        idReserva: this.reservaSeleccionada.idReserva,
        fechaSalida: fechaSalidaEditada,
      }
      console.log(reserva);
    }else {
      this.editarReservaForm.markAllAsTouched();
    }
  }



  disminuirCantidad(servicio: string) {
    switch (servicio) {
      case 'spa':
        if(this.cantidadSpa > 0){
          this.cantidadSpa--;
          this.editarReservaForm.get('cantidadSpa')?.setValue(this.cantidadSpa);
        }
        break;
      case 'desayuno':
        if(this.cantidadDesayuno > 0){
          this.cantidadDesayuno--;
          this.editarReservaForm.get('cantidadDesayuno')?.setValue(this.cantidadDesayuno);
        }
        break;
    }

  }

  aumentarCantidad(servicio: string) {
    console.log("aaaaaaaaaaaaaaaaaa"+servicio);
    switch (servicio) {
      case 'spa':
        this.cantidadSpa++;
        this.editarReservaForm.get('cantidadSpa')?.setValue(this.cantidadSpa);
        break;
      case 'desayuno':
        this.cantidadDesayuno++;
        this.editarReservaForm.get('cantidadDesayuno')?.setValue(this.cantidadDesayuno);
        break;
    }
  }

  cargarFechaMaximaAmpliacion(){
    console.log(this.reservaSeleccionada.fechaSalida);
    this.reservasService.getFechaMaximaAmpliacion(this.reservaSeleccionada.habitacion.idHabitacion,this.reservaSeleccionada.fechaSalida).subscribe({
      next: (response) => {
        this.fechaMaximaAmpliacion = new Date(response);
        console.log(this.fechaMaximaAmpliacion);
        console.log(this.fechaSalida)
        console.log(this.fechaMinSalida);
        this.cargarFormulario();

      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  cargarServiciosAdicionales(){
    this.reservasService.getServiciosReserva(this.reservaSeleccionada.idReserva).subscribe({
      next: (response) => {
        this.serviciosAdicionales = response;
        this.cargarFechaMaximaAmpliacion();

      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  ngOnChanges(changes: SimpleChanges) {
    if(changes['reservaSeleccionada'] && changes['reservaSeleccionada'].currentValue) {
      this.habitacionSeleccionada = this.reservaSeleccionada.habitacion;
      this.cargarServiciosAdicionales();

    }
  }
}
