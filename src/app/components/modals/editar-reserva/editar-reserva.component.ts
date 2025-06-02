import {
  AfterViewInit,
  Component,
  ElementRef, EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';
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
  @Output() reservaEditada = new EventEmitter<any>();

  @ViewChild('modalEditarReserva') modalElement!: ElementRef;
  modal: any;
  editarReservaForm: FormGroup;
  fechaEntrada : Date;
  fechaSalida: Date;
  fechaActual = new Date();
  fechaMinSalida = new Date();
  noches: number = 0;
  precioTotal: number = 0;

  habitacionSeleccionada: Habitacion | null = null;

  serviciosAdicionales: any;
  cantidadSpa: number = 0;
  cantidadDesayuno: number = 0;
  cantidadParking: number = 0;
  cantidades: any={
    SPA: 0,
    Desayuno: 0,
    Parking: 0
  }

  fechaMaximaAmpliacion :Date;
  serviciosContratados: any;

  constructor(private formBuilder: FormBuilder,
              private reservasService: ReservasService) {
    this.fechaMinSalida.setDate(this.fechaMinSalida.getDate() + 1);
    this.crearFormulario();
  }

  ngOnInit(): void {
    if(this.reservaSeleccionada){
      this.precioTotal = this.reservaSeleccionada.precioTotal;
    }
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
        cantidadSpa: cantidadSPA,
        cantidadDesayuno: cantidadDesayuno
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

      console.log(this.editarReservaForm.get("serviciosAdicionales")?.value.Parking);

      this.calcularPrecioTotal();

      if(this.editarReservaForm.get("serviciosAdicionales")?.value.Parking == true){
        console.log("entro");
        console.log(this.noches);
        this.cantidadParking = this.noches;
      }else{
        this.cantidadParking = 0;
      }

      if(this.editarReservaForm.get("serviciosAdicionales")?.value.SPA == true){
        this.cantidadSpa = this.editarReservaForm.get("cantidadSpa")?.value;
      }else{
        this.cantidadSpa = 0;
      }

      if(this.editarReservaForm.get("serviciosAdicionales")?.value.Desayuno == true){
        this.cantidadDesayuno = this.editarReservaForm.get("cantidadDesayuno")?.value;
      }else{
        this.cantidadDesayuno = 0;
      }


      let reserva = {
        idReserva: this.reservaSeleccionada.idReserva,
        fechaEntrada: this.reservaSeleccionada.fechaEntrada,
        fechaSalida: fechaSalidaEditada,
        precioTotal: this.precioTotal,
        cliente: {
          idCliente: this.reservaSeleccionada.cliente.idCliente
        },
        habitacion: {
          idHabitacion: this.reservaSeleccionada.habitacion.idHabitacion
        },
        estadosReserva: {
          idEstadoReserva: this.reservaSeleccionada.estadosReserva.idEstadoReserva
        }
      }

      let serviciosContratados = [
        {
          idReservaServicio: this.serviciosAdicionales?.find(s => s.nombreServicio === 'Desayuno')?.idReservaServicio,
          reserva:{
            idReserva: this.reservaSeleccionada.idReserva
          },
          servicio:{
            idServicio: 1
          },
          nombreServicio: 'Desayuno',
          cantidad: this.cantidadDesayuno,
          precio: 12.5,
          total: this.cantidadDesayuno * 12.5
        },
        {
          idReservaServicio: this.serviciosAdicionales?.find(s => s.nombreServicio === 'SPA')?.idReservaServicio,
          reserva:{
            idReserva: this.reservaSeleccionada.idReserva
          },
          servicio:{
            idServicio: 2
          },
          nombreServicio: 'SPA',
          cantidad: this.cantidadSpa,
          precio: 25,
          total: this.cantidadSpa * 15
        },
        {
          idReservaServicio: this.serviciosAdicionales?.find(s => s.nombreServicio === 'Parking')?.idReservaServicio,
          reserva:{
            idReserva: this.reservaSeleccionada.idReserva
          },
          servicio:{
            idServicio: 3
          },
          nombreServicio: 'Parking',
          cantidad: this.cantidadParking,
          precio: 10,
          total: this.cantidadParking * 10
        }
      ]
      console.log(serviciosContratados);

      this.reservasService.updateReserva(reserva).subscribe({
        next: (response) => {
          this.reservasService.updateReservaServicios(serviciosContratados).subscribe({
            next: (response) => {
              console.log(response);
              this.reservaEditada.emit();
              this.modal.hide();
            },
            error: (error) => {
              console.log(error);
            }
          })

        },
        error: (error) => {
          console.log(error);
        }
      })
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
        this.calcularPrecioTotal();
        break;
      case 'desayuno':
        if(this.cantidadDesayuno > 0){
          this.cantidadDesayuno--;
          this.editarReservaForm.get('cantidadDesayuno')?.setValue(this.cantidadDesayuno);
        }
        this.calcularPrecioTotal();
        break;
    }

  }

  aumentarCantidad(servicio: string) {
    switch (servicio) {
      case 'spa':
        this.cantidadSpa++;
        this.editarReservaForm.get('cantidadSpa')?.setValue(this.cantidadSpa);
        this.calcularPrecioTotal();
        break;
      case 'desayuno':
        this.cantidadDesayuno++;
        this.editarReservaForm.get('cantidadDesayuno')?.setValue(this.cantidadDesayuno);
        this.calcularPrecioTotal();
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
        console.log(this.serviciosAdicionales);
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
      this.precioTotal = this.reservaSeleccionada.precioTotal;

    }
  }

  private calcularNoches() {
    const fechaEntrada = new Date(this.editarReservaForm.get('fechaEntrada')?.value);
    const fechaSalida = new Date(this.editarReservaForm.get('fechaSalida')?.value);

    const diferencia = fechaSalida.getTime() - fechaEntrada.getTime();
    this.noches = Math.ceil(diferencia / (1000 * 60 * 60 * 24));
    console.log("Noches: "+this.noches);
  }

  private calcularPrecioTotal() {

    this.calcularNoches();


    this.precioTotal = this.habitacionSeleccionada.precioNoche * this.noches;

    this.serviciosContratados = [];

    if(this.editarReservaForm.get('serviciosAdicionales')?.value.Parking === true){
      this.serviciosContratados.push({
        nombre: "Parking",
        precio: 10
      });
    }
    if(this.editarReservaForm.get('serviciosAdicionales')?.value.SPA === true){
      this.serviciosContratados.push({
        nombre: "SPA",
        precio: 25
      });
    }
    if(this.editarReservaForm.get('serviciosAdicionales')?.value.Desayuno === true){
      this.serviciosContratados.push({
        nombre: "Desayuno",
        precio: 12.5
      });
    }




    for (const servicio of this.serviciosContratados) {
      switch (servicio.nombre) {
        case 'Desayuno':
          this.precioTotal += this.editarReservaForm.get('cantidadDesayuno')?.value * servicio.precio;
          console.log("precio desayuno: "+ this.editarReservaForm.get('cantidadDesayuno')?.value * servicio.precio);
          break;
        case 'SPA':
          this.precioTotal += this.editarReservaForm.get('cantidadSpa')?.value * servicio.precio;
          console.log("precio spa: "+ this.editarReservaForm.get('cantidadSpa')?.value * servicio.precio);
          break;
        case 'Parking':
          this.precioTotal += servicio.precio * this.noches;
          console.log("precio parking: "+ servicio.precio * this.noches);
          break;
      }
    }
    console.log("precio total: "+ this.precioTotal);
  }

  cambiarServiciosAdicionales() {
    this.serviciosAdicionales.Parking = this.editarReservaForm.value.serviciosAdicionales.Parking;

    if(this.editarReservaForm.get('serviciosAdicionales')?.get('SPA')?.value == true){

    }
    if(this.editarReservaForm.get('serviciosAdicionales')?.get('Desayuno')?.value == false){
    }

    this.calcularPrecioTotal();
  }

  cambiarSpa() {

    if(this.editarReservaForm.get('serviciosAdicionales')?.get('SPA')?.value == true){
      this.editarReservaForm.get('cantidadSpa')?.setValue(1);
    }else{
      this.editarReservaForm.get('cantidadSpa')?.setValue(0);
    }
    this.calcularPrecioTotal();
  }

  cambiarDesayuno() {
    if(this.editarReservaForm.get('serviciosAdicionales')?.get('Desayuno')?.value == true){
      this.editarReservaForm.get('cantidadDesayuno')?.setValue(1);
    }else{
      this.editarReservaForm.get('cantidadDesayuno')?.setValue(0);
    }
    this.calcularPrecioTotal();
  }

  ajustarPrecio() {
    this.calcularPrecioTotal();
  }
}
