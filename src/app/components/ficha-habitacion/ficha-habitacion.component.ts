import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {HabitacionesService} from "../../services/habitaciones.service";
import {Habitacion} from "../../models/habitacion";
import {Reservas} from "../../models/reservas";
import {ReservasService} from "../../services/reservas.service";
import {Clientes} from "../../models/clientes";
import {ClientesService} from "../../services/clientes.service";
import {FacturasService} from "../../services/facturas.service";

@Component({
  selector: 'app-ficha-habitacion',
  templateUrl: './ficha-habitacion.component.html',
  styleUrls: ['./ficha-habitacion.component.css']
})
export class FichaHabitacionComponent implements OnInit , OnDestroy{
  habitacion: Habitacion;
  reservas: Reservas[];
  clientes: Clientes[];
  limpiadorDiario: any;
  popStateListener: any;
  fechaLimpiezaDiaria: Date;


  constructor(private route: ActivatedRoute,
              private habitacionesService: HabitacionesService,
              private reservasService: ReservasService,
              private clientesService: ClientesService,
              private router: Router,
              private facturasService: FacturasService) {

  }

  ngOnInit(): void {

    this.cargarDatos();

    // Escuchar el evento de historial
    this.popStateListener = () => {
      // Aquí se vuelve a mostrar la vista por history.back()
      this.cargarDatos(); // Vuelves a cargar los datos
    };
    console.log(this.habitacion);
    window.addEventListener('popstate', this.popStateListener);
  }

  ngOnDestroy(): void {
    // Limpias el listener al destruir el componente
    window.removeEventListener('popstate', this.popStateListener);
  }

  descargarFactura(reserva) {
    console.log(reserva);
    this.facturasService.descargarFactura(reserva.idReserva).subscribe({
      next: (response) => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `factura_${reserva.cliente.idCliente}_${reserva.cliente.nombre.replace(/ /g, '_')}.pdf`;
        a.click();

        window.URL.revokeObjectURL(url); // limpia el objeto Blob
      },
      error: (error) => {
        console.log(error);
      }
    });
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

  cargarLimpiadorDiario(){
    this.habitacionesService.getUltimoLimpiadorDiario(this.habitacion.idHabitacion).subscribe({
      next: (response) => {
        this.limpiadorDiario = response.nombre;
        console.log(this.limpiadorDiario);

        this.fechaLimpiezaDiaria = response.fecha;
      },
      error: (error) => {
        console.log(error);
      }
    })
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

  private cargarDatos() {
    this.habitacionesService.getHabitacionId(this.route.snapshot.params['id']).subscribe({
      next: (response) => {
        this.habitacion = response;
        this.cargarReservas();
        this.cargarClientes();
        this.cargarLimpiadorDiario();
        console.log(response);
      },
      error: (error) => {
        console.log(error);
      }
    })
  }
}
