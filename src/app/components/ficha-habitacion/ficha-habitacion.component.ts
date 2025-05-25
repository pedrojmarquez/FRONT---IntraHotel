import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {HabitacionesService} from "../../services/habitaciones.service";
import {Habitacion} from "../../models/habitacion";
import {Reservas} from "../../models/reservas";
import {ReservasService} from "../../services/reservas.service";
import {Clientes} from "../../models/clientes";
import {ClientesService} from "../../services/clientes.service";

@Component({
  selector: 'app-ficha-habitacion',
  templateUrl: './ficha-habitacion.component.html',
  styleUrls: ['./ficha-habitacion.component.css']
})
export class FichaHabitacionComponent implements OnInit {
  habitacion: Habitacion;
  reservas: Reservas[];
  clientes: Clientes[];

  constructor(private route: ActivatedRoute,
              private habitacionesService: HabitacionesService,
              private reservasService: ReservasService,
              private clientesService: ClientesService,
              private router: Router) {

  }

  ngOnInit(): void {
    this.habitacionesService.getHabitacionId(this.route.snapshot.params['id']).subscribe({
      next: (response) => {
        this.habitacion = response;
        this.cargarReservas();
        this.cargarClientes();
        console.log(response);
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  descargarFactura(reserva: any) {

  }

  private cargarReservas() {
    this.reservasService.getReservasByHabitacion(this.habitacion.idHabitacion).subscribe({
      next: (response) => {
        this.reservas = response;
        console.log(this.reservas);
      },
      error: (error) => {
        console.log(error);
      }
    });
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

  private cargarClientes() {
    this.clientesService.getClientesReservaHabitacion(this.habitacion.idHabitacion).subscribe({
      next: (response) => {
        this.clientes = response;
        console.log(this.clientes);
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  volver() {
    this.router.navigate(['/habitaciones']);
  }
}
