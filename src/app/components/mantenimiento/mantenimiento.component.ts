import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {HabitacionesService} from "../../services/habitaciones.service";
import Swal from 'sweetalert2';


@Component({
  selector: 'app-mantenimiento',
  templateUrl: './mantenimiento.component.html',
  styleUrls: ['./mantenimiento.component.css']
})
export class MantenimientoComponent implements OnInit,AfterViewInit {
  habitaciones: any[] = [];
  numPendientes: any;
  plantaSeleccionada: number = 0;
  habitacionSeleccionada: any;
  idIncidenciaSeleccionada: number | null = null;
  imagenesIncidencias: any[] = [];
  imagenesPorHabitacion: { [idHabitacion: number]: any } = {};
  verImagenes: boolean = false;
  habitacionIdSeleccionada: number | null = null;


  constructor(private habitacionesService: HabitacionesService) {
  }



  ngOnInit(): void {
    this.cargarHabitacionesMantenimiento();


    console.log(this.imagenesPorHabitacion);
    console.log(this.habitaciones);
  }
  ngAfterViewInit() {
    // this.habitacionesLimpiadas = this.habitacionesLimpiadas[0];

  }

  toggleImagenes(idHabitacion: number) {
    if (this.habitacionIdSeleccionada === idHabitacion) {
      this.habitacionIdSeleccionada = null; // Ocultar si se vuelve a clicar
    } else {
      this.habitacionIdSeleccionada = idHabitacion; // Mostrar solo esta
    }
  }

  cargarHabitacionesMantenimiento() {
    this.plantaSeleccionada = 0;
    this.resetFiltro()
    this.habitacionesService.getHabitacionesMantenimiento().subscribe({
      next: (response) => {
        this.habitaciones = response;

        this.numPendientes = this.habitaciones.length;
        console.log(this.habitaciones);


        //Cargar imagenes
        for(const habitacion of this.habitaciones){
          this.cargarImagenesIncidencias(habitacion);
        }



        console.log(this.imagenesPorHabitacion);
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  cargarHabitacionesMantenimientoPorPlanta(planta: number) {
    this.habitacionesService.getHabitacionesMantenimiento(planta).subscribe({
      next: (response) => {
        this.habitaciones = response;
        this.numPendientes = this.habitaciones.length;
        console.log(this.habitaciones);


        //Cargar imagenes
        for(const habitacion of this.habitaciones){
          this.cargarImagenesIncidencias(habitacion);
        }

      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  cargarImagenesIncidencias(habitacion: any) {
    this.habitacionesService.getImagenesIncidencias(habitacion.idHabitacion).subscribe({
      next: (response) => {
        this.imagenesPorHabitacion[habitacion.idHabitacion] = response;
        if(this.imagenesPorHabitacion[habitacion.idHabitacion].length > 0){
          this.imagenesPorHabitacion[habitacion.idHabitacion].forEach((imagen: any) => {
            imagen.rutaImagen = "http://192.168.1.105:8081/hotel" + imagen.rutaImagen;
          })
        }

      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  resetFiltro(): void {
    const radios = document.getElementsByName('value-radio') as NodeListOf<HTMLInputElement>;
    radios.forEach(radio => radio.checked = false);
    this.plantaSeleccionada = 0;
  }
  onPlantaChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target && target.name === 'value-radio') {
      this.plantaSeleccionada = parseInt(target.value, 10);
      this.cargarHabitacionesMantenimientoPorPlanta(this.plantaSeleccionada)
    }
  }


  onMantenimientoRealizado($event: any) {
    if(this.plantaSeleccionada === 0){
      this.cargarHabitacionesMantenimiento();
    }else{
      this.cargarHabitacionesMantenimientoPorPlanta(this.plantaSeleccionada);
    }
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      }
    });
    Toast.fire({
      icon: "success",
      title: "Mantenimiento realizado correctamente"
    });

  }

  selccionarHabitacionMantenimiento(habitacion: any, idIncidencia: any) {
    this.habitacionSeleccionada = habitacion;
    this.idIncidenciaSeleccionada = idIncidencia;
  }
}
