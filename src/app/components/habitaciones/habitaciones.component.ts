import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from "@angular/forms";
import {HabitacionesService} from "../../services/habitaciones.service";
import {Habitacion} from "../../models/habitacion";

@Component({
  selector: 'app-habitaciones',
  templateUrl: './habitaciones.component.html',
  styleUrls: ['./habitaciones.component.css']
})
export class HabitacionesComponent implements OnInit {
  buscadorHabitacionForm: FormGroup;
  habitacionesEncontradas: Habitacion[];

  constructor(private formBuilder: FormBuilder,
              private habitacionesService: HabitacionesService) {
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
      estado: ['']
    });


  }
  limpiarFormulario() {
    this.buscadorHabitacionForm.reset({
      tipoBusqueda: 'habitacion',
      numeroHabitacion: '',
      tipo: '',  // Aquí forzamos la opción "Seleccione..."
      capacidad: '',
      'value-radio': '',
      estado: ''
    });
  }



  buscadorHabitacion() {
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

}
