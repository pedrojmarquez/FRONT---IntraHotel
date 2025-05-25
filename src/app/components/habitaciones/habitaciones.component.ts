import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from "@angular/forms";
import {HabitacionesService} from "../../services/habitaciones.service";
import {Habitacion} from "../../models/habitacion";
import {Router} from "@angular/router";

@Component({
  selector: 'app-habitaciones',
  templateUrl: './habitaciones.component.html',
  styleUrls: ['./habitaciones.component.css']
})
export class HabitacionesComponent implements OnInit {
  buscadorHabitacionForm: FormGroup;
  habitacionesEncontradas: Habitacion[];
  fechaActual: Date;
  fechaMinSalida: Date;

  constructor(private formBuilder: FormBuilder,
              private habitacionesService: HabitacionesService,
              private router: Router) {
    this.fechaActual = new Date();
    this.fechaMinSalida = new Date();
    this.crearFormulario();
  }

  ngOnInit(): void {
    let params = {
      'tipoBusqueda': 'habitacion',
      'numeroHabitacion': '',
      'tipo': '',
      'capacidad': '',
      'planta': '',
      'estado': ''
    }
    this.habitacionesService.buscadorHabitaciones(params).subscribe({
      next: (response) => {
        this.habitacionesEncontradas = response;
        console.log(response);
      },
      error: (error) => {
        console.log(error);
      }
    })
  }



  private crearFormulario() {
    this.buscadorHabitacionForm = this.formBuilder.group({
      tipoBusqueda: ['habitacion'],
      numeroHabitacion: [''],
      tipo: [''],
      capacidad: [''],
      'value-radio': [''],
      estado: [''],
      apellidos: [''],
      nombre: [''],
      dni: [''],
      telefono: [''],
      fechaEntrada: [''],
      fechaSalida: [''],
      fechaReserva: [''],
      estadoReserva: ['']
    });


  }
  limpiarFormulario() {
    if(this.buscadorHabitacionForm.get('tipoBusqueda')?.value === 'habitacion') {
      this.buscadorHabitacionForm.reset({
        tipoBusqueda: 'habitacion',
        numeroHabitacion: '',
        tipo: '',  // Aquí forzamos la opción "Seleccione..."
        capacidad: '',
        'value-radio': '',
        estado: '',
        apellidos: '',
        nombre: '',
        dni: '',
        telefono: '',
        fechaEntrada: '',
        fechaSalida: '',
        fechaReserva: '',
        estadoReserva: ''
      });
    }
    if (this.buscadorHabitacionForm.get('tipoBusqueda')?.value === 'cliente') {
      this.buscadorHabitacionForm.reset({
        tipoBusqueda: 'cliente',
        numeroHabitacion: '',
        tipo: '',
        capacidad: '',
        'value-radio': '',
        estado: '',
        apellidos: '',
        nombre: '',
        dni: '',
        telefono: '',
        fechaEntrada: '',
        fechaSalida: '',
        fechaReserva: '',
        estadoReserva: ''
      });
    }
    if(this.buscadorHabitacionForm.get('tipoBusqueda')?.value === 'reserva') {
      this.buscadorHabitacionForm.reset({
        tipoBusqueda: 'reserva',
        numeroHabitacion: '',
        tipo: '',
        capacidad: '',
        'value-radio': '',
        estado: '',
        apellidos: '',
        nombre: '',
        dni: '',
        telefono: '',
        fechaEntrada: '',
        fechaSalida: '',
        fechaReserva: '',
        estadoReserva: ''
      });
    }

  }



  buscadorHabitacion() {

    //TIPO DE BUSQUEDA HABITACION
    if(this.buscadorHabitacionForm.get('tipoBusqueda')?.value === 'habitacion') {
      let buscador = {
        'tipoBusqueda': 'habitacion',
        'numeroHabitacion': this.buscadorHabitacionForm.get('numeroHabitacion')?.value,
        'tipo': this.buscadorHabitacionForm.get('tipo')?.value,
        'capacidad': this.buscadorHabitacionForm.get('capacidad')?.value,
        'planta': this.buscadorHabitacionForm.get('value-radio')?.value,
        'estado': this.buscadorHabitacionForm.get('estado')?.value
      }
      console.log(buscador);
      this.habitacionesService.buscadorHabitaciones(buscador).subscribe({
        next: (response) => {
          this.habitacionesEncontradas = response;
          console.log(response);
        },
        error: (error) => {
          console.log(error);
        }
      })
    }

    //TIPO DE BUSQUEDA CLIENTE
    if(this.buscadorHabitacionForm.get('tipoBusqueda')?.value === 'cliente') {
      let buscador = {
        'tipoBusqueda': 'cliente',
        'apellidos': this.buscadorHabitacionForm.get('apellidos')?.value,
        'nombre': this.buscadorHabitacionForm.get('nombre')?.value,
        'dni': this.buscadorHabitacionForm.get('dni')?.value,
        'telefono': this.buscadorHabitacionForm.get('telefono')?.value,
      }
      console.log(buscador);
      this.habitacionesService.buscadorHabitaciones(buscador).subscribe({
        next: (response) => {
          this.habitacionesEncontradas = response;
          console.log(response);
        },
        error: (error) => {
          console.log(error);
        }
      })
    }


    //TIPO DE BUSQUEDA RESERVA
    if(this.buscadorHabitacionForm.get('tipoBusqueda')?.value === 'reserva') {

      if(this.buscadorHabitacionForm.get('fechaEntrada')?.value === '') {
        if(this.buscadorHabitacionForm.get('fechaSalida')?.value === '') {
          let buscador = {
            'tipoBusqueda': 'reserva',
            'fechaEntrada': '',
            'fechaSalida': '',
            'fechaReserva': '',
            'estadoReserva': this.buscadorHabitacionForm.get('estadoReserva')?.value
          }

          console.log(buscador);
          this.habitacionesService.buscadorHabitaciones(buscador).subscribe({
            next: (response) => {
              this.habitacionesEncontradas = response;
              console.log(response);
            },
            error: (error) => {
              console.log(error);
            }
          })
        }else{
          if(this.buscadorHabitacionForm.get('fechaReserva')?.value === '') {
            let buscador = {
              'tipoBusqueda': 'reserva',
              'fechaEntrada': '',
              'fechaSalida': this.buscadorHabitacionForm.get('fechaSalida')?.value.toLocaleDateString('en-CA'),
              'fechaReserva': '',
              'estadoReserva': this.buscadorHabitacionForm.get('estadoReserva')?.value
            }

            console.log(buscador);
            this.habitacionesService.buscadorHabitaciones(buscador).subscribe({
              next: (response) => {
                this.habitacionesEncontradas = response;
                console.log(response);
              },
              error: (error) => {
                console.log(error);
              }
            })
          }else{
            let buscador = {
              'tipoBusqueda': 'reserva',
              'fechaEntrada': '',
              'fechaSalida': this.buscadorHabitacionForm.get('fechaSalida')?.value.toLocaleDateString('en-CA'),
              'fechaReserva': this.buscadorHabitacionForm.get('fechaReserva')?.value.toLocaleDateString('en-CA'),
              'estadoReserva': this.buscadorHabitacionForm.get('estadoReserva')?.value
            }

            console.log(buscador);
            this.habitacionesService.buscadorHabitaciones(buscador).subscribe({
              next: (response) => {
                this.habitacionesEncontradas = response;
                console.log(response);
              },
              error: (error) => {
                console.log(error);
              }
            })
          }

        }
      }else{
        if(this.buscadorHabitacionForm.get('fechaReserva')?.value === '') {
          let buscador = {
            'tipoBusqueda': 'reserva',
            'fechaEntrada': this.buscadorHabitacionForm.get('fechaEntrada')?.value.toLocaleDateString('en-CA'),
            'fechaSalida': this.buscadorHabitacionForm.get('fechaSalida')?.value.toLocaleDateString('en-CA'),
            'fechaReserva': '',
            'estadoReserva': this.buscadorHabitacionForm.get('estadoReserva')?.value
          }

          console.log(buscador);
          this.habitacionesService.buscadorHabitaciones(buscador).subscribe({
            next: (response) => {
              this.habitacionesEncontradas = response;
              console.log(response);
            },
            error: (error) => {
              console.log(error);
            }
          })
        }else{
          let buscador = {
            'tipoBusqueda': 'reserva',
            'fechaEntrada': this.buscadorHabitacionForm.get('fechaEntrada')?.value.toLocaleDateString('en-CA'),
            'fechaSalida': this.buscadorHabitacionForm.get('fechaSalida')?.value.toLocaleDateString('en-CA'),
            'fechaReserva': this.buscadorHabitacionForm.get('fechaReserva')?.value.toLocaleDateString('en-CA'),
            'estadoReserva': this.buscadorHabitacionForm.get('estadoReserva')?.value
          }

          console.log(buscador);
          this.habitacionesService.buscadorHabitaciones(buscador).subscribe({
            next: (response) => {
              this.habitacionesEncontradas = response;
              console.log(response);
            },
            error: (error) => {
              console.log(error);
            }
          })
        }

      }


    }
  }

  getEstadoClass(estado: string): string {
    switch(estado?.toLowerCase()) {
      case 'disponible': return 'bg-disponible';
      case 'ocupada': return 'bg-ocupada';
      case 'limpieza': return 'bg-limpieza';
      case 'mantenimiento': return 'bg-mantenimiento';
      case 'limpieza/mantenimiento': return 'bg-limp-mant';
      default: return 'bg-default';
    }
  }

  ajustarMinDate() {
    this.fechaMinSalida.setDate(this.buscadorHabitacionForm.get('fechaEntrada')?.value.getDate() + 1);
    this.buscadorHabitacionForm.get('fechaSalida')?.setValue(this.fechaMinSalida);
  }

  verHabitacion(idHabitacion: number) {

    this.router.navigate(['/habitaciones', idHabitacion]);

  }
}
