import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {Reservas} from "../../models/reservas";
import {ReservasService} from "../../services/reservas.service";
import {MessageService} from "primeng/api";
import {Subscription} from "rxjs";
import Swal from 'sweetalert2';
import {FacturasService} from "../../services/facturas.service";


@Component({
  selector: 'app-reservas',
  templateUrl: './reservas.component.html',
  styleUrls: ['./reservas.component.css']
})
export class ReservasComponent implements OnInit , OnDestroy{
  numRreservas = 0;
  numHabitaciones = 0;
  numMantenimiento = 0;
  numPendientes = 0;
  reservas: Reservas[];
  visible: any;
  reservaSeleccionada: any = null;
  reservaActual: any = null;
  estadoActual: any = null;


  selectedReservas: Reservas[] = [];  // Para selección de filas
  loading: boolean = true;  // Indicador de carga
  searchValue: string = '';  // Valor del input para búsqueda
  @ViewChild('dt') dt: any;
  estadosReserva: any[];
  estadisticas: any;

  private subscription: Subscription;


  constructor(private reservasService: ReservasService,
              private messageService: MessageService,
              private facturasService: FacturasService) {
    this.cargarReservas();
    this.cargarEstadosReservas();
    this.cargarEstaisticas();
  }

  private cargarReservas() {
    this.reservasService.getReservas().subscribe({
      next: (response) => {
        this.loading = false;
        this.reservas = response;
        console.log(this.reservas);
        this.numRreservas = this.reservas.length;
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

  ngOnInit() {
    this.subscription = this.reservasService.refrescarTabla$.subscribe(() => {
      this.cargarReservas();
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
        title: "Check-in realizado correctamente"
      });
    });
  }
  ngOnDestroy() {
    this.subscription.unsubscribe();
  }



  onGlobalFilter(event: any) {
    this.dt.filterGlobal(event.target.value, 'contains');
  }

  showDialog(reserva: Reservas) {
    this.reservaActual = reserva;
    this.reservaSeleccionada = reserva;
    this.estadoActual = reserva.estadosReserva;
    this.visible = true;
  }

  private cargarEstadosReservas() {
    this.reservasService.getEstadosReservas().subscribe({
      next: (response) => {
        this.estadosReserva = response;
        console.log(this.estadosReserva);
      },
      error: (error) => {
        console.log(error);
      }
    })

  }

  cambiarEstadoReserva() {
    this.reservasService.updateReservaEstado(this.reservaSeleccionada).subscribe({
      next: (response) => {
        this.cargarReservas();
        this.visible = false;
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
          title: "Cambio de estado realizado correctamente"
        });
      },
      error: (error) => {
        console.log(error);
      }
    })
  }
  seleccionarEstado(estado: any) {
    this.reservaSeleccionada.estadosReserva = estado;
    this.estadoActual = estado;
  }

  cancelarEstado() {
    this.cargarReservas();
    this.visible = false;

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

  reservaEditada($event: any) {
    this.cargarReservas();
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
      title: "Reserva editada correctamente"
    });
  }

  private cargarEstaisticas() {
    this.reservasService.getEstadisticas().subscribe({
      next: (response) => {
        console.log(response);
        this.numHabitaciones = (response.numHabitaciones * 100) / 100;
        this.numMantenimiento = response.numMantenimiento;
        this.numPendientes = response.numPendientes;

        console.log(this.numHabitaciones);

      },
      error: (error) => {
        console.log(error);
      }
    })
  }
}
