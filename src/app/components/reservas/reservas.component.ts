import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {Reservas} from "../../models/reservas";
import {ReservasService} from "../../services/reservas.service";
import {MessageService} from "primeng/api";
import {Subscription} from "rxjs";

@Component({
  selector: 'app-reservas',
  templateUrl: './reservas.component.html',
  styleUrls: ['./reservas.component.css']
})
export class ReservasComponent implements OnInit , OnDestroy{
  numRreservas = 0;
  numHabitaciones = 0;
  numConfirmadas = 0;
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

  private subscription: Subscription;


  constructor(private reservasService: ReservasService,
              private messageService: MessageService) {
    this.cargarReservas();
    this.cargarEstadosReservas();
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
    this.reservasService.updateReserva(this.reservaSeleccionada).subscribe({
      next: (response) => {
        this.cargarReservas();
        this.visible = false;

        this.messageService.add({
          severity: 'success', // "success", "info", "warn", "error"
          summary: 'Éxito',
          detail: 'Los cambios han sido guardados',
          life: 2000 // milisegundos
        });
      },
      error: (error) => {
        console.log(error);
      }
    })
  }
  seleccionarEstado(estado: any) {
    this.reservaSeleccionada.estadosReserva = estado;
  }

  cancelarEstado() {
    this.cargarReservas();
    this.visible = false;

  }

}
