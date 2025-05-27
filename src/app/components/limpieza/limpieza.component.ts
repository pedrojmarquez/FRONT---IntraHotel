import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {HabitacionesService} from "../../services/habitaciones.service";
import Swal from 'sweetalert2';


@Component({
  selector: 'app-limpieza',
  templateUrl: './limpieza.component.html',
  styleUrls: ['./limpieza.component.css']
})
export class LimpiezaComponent implements  OnInit ,AfterViewInit{

  habitaciones: any[] = [];
  habitacionesLimpiadas: any[] = [];
  numPendientes: any;
  plantaSeleccionada: number = 0;
  @ViewChild('check', {static: false}) check: any
  habitacionSeleccionada: any;

  constructor(private habitacionesService: HabitacionesService) {
  }

  marcarLimpia(habitacion: any) {

  }

  ngOnInit(): void {
    this.cargarHabitacionesLimpieza();
  }
  ngAfterViewInit() {
    // this.habitacionesLimpiadas = this.habitacionesLimpiadas[0];

  }

  cargarHabitacionesLimpieza() {
    this.plantaSeleccionada = 0;
    this.resetFiltro()
    this.habitacionesService.getHabitacionesLimpieza().subscribe({
      next: (response) => {
        this.habitaciones = response;
        // response.forEach((habitacion: any) => {
        //   this.habitacionesLimpiadas.push(habitacion);
        // })
        this.numPendientes = this.habitaciones.length;
        console.log(this.habitaciones);
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  cargarHabitacionesLimpiezaPorPlanta(planta: number) {
    this.habitacionesService.getHabitacionesLimpieza(planta).subscribe({
      next: (response) => {
        this.habitaciones = response;
        this.numPendientes = this.habitaciones.length;
        console.log(this.habitaciones);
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
      this.cargarHabitacionesLimpiezaPorPlanta(this.plantaSeleccionada)
    }
  }

  limpiarHabitaciones() {
    this.habitacionesService.limpiarHabitaciones(this.habitacionesLimpiadas).subscribe({
      next: (response) => {
        console.log("Habitaciones limpiadas");
        console.log(response);
        this.cargarHabitacionesLimpieza();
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
          title: "Habitaciones marcadas como limpias"
        });

      },
      error: (error) => {
        console.log(error);
      }
    })

  }

  cambiarEstadoHabitacion(habitacion: any, event: Event, index: number): void {
    const checked = (event.target as HTMLInputElement).checked;

    if (checked) {
      // Añadir solo si no está ya
      const yaEsta = this.habitacionesLimpiadas.some(h => h.idHabitacion === habitacion.idHabitacion);
      if (!yaEsta) {
        this.habitacionesLimpiadas.push(habitacion);
      }
    } else {
      this.habitacionesLimpiadas = this.habitacionesLimpiadas.filter(h => h.idHabitacion !== habitacion.idHabitacion);
    }

    console.log(this.habitacionesLimpiadas);
  }

  guardarIncidencia($event: any) {
    if(this.plantaSeleccionada === 0){
      this.cargarHabitacionesLimpieza();
    }else{
      this.cargarHabitacionesLimpiezaPorPlanta(this.plantaSeleccionada);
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
      title: "Incidencia guardada correctamente"
    });

  }

  guardarLogLimpiezaDiaria(habitacion: any, limpiado: number) {
    let logLimpiezaDiaria = {
      idHabitacion: habitacion.idHabitacion,
      limpiado: limpiado
    }

    this.habitacionesService.saveLogLimpiezaDiaria(logLimpiezaDiaria,habitacion.idHabitacion).subscribe({
      next: (response) => {

        if(response.limpiado === 1){
          this.cargarHabitacionesLimpiezaPorPlanta(this.plantaSeleccionada);
          console.log("Log guardado");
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
            title: "Habitacion marcada como limpia"
          });
        }else{
          this.cargarHabitacionesLimpiezaPorPlanta(this.plantaSeleccionada);
          console.log("Log guardado");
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
            title: "Habitacion marcada como NO limpia"
          });
        }



      },
      error: (error) => {
        console.log(error);
      }
    })


  }
}
