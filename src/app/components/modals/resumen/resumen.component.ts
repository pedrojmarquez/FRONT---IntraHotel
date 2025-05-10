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
import {Habitacion} from "../../../models/habitacion";
import {Clientes} from "../../../models/clientes";
import {ReservasService} from "../../../services/reservas.service";
import {ClientesService} from "../../../services/clientes.service";
declare var bootstrap: any;

@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.component.html',
  styleUrls: ['./resumen.component.css']
})
export class ResumenComponent implements OnInit,AfterViewInit,OnChanges {
  @ViewChild('modalResumen') modalElement!: ElementRef;
  modal: any;
  @Input() habitacionSeleccionada!: Habitacion;
  @Input() fechas!: any;
  @Input() cliente!: Clientes;
  @Input() serviciosAdicionales!: any;
  @Output() reservaEvent = new EventEmitter<any>();
  reserva: any;
  serviciosContratados: any;
  importeTotal: number;

  constructor(private reservasService: ReservasService,
              private clientesService: ClientesService) {

  }
  ngOnInit() {
  }

  ngAfterViewInit(): void {

    if (this.modalElement?.nativeElement) {
      this.modal = new bootstrap.Modal(this.modalElement.nativeElement);
    }
  }

  cerrarModal() {
    if (this.modal) {
      this.modal.hide();
    }
  }

  obtenerDatosServiciosContratados() {
    const clavesTrue = Object.keys(this.serviciosAdicionales).filter(key => this.serviciosAdicionales[key]);
    console.log(clavesTrue);
    this.reservasService.getServiciosContratados(clavesTrue).subscribe({
      next: (response) => {
        this.serviciosContratados = response;
        console.log(this.serviciosContratados);
        this.calcularPrecioTotal();
      },
      error: (error) => {
        console.log(error);
      }
    })

  }

  calcularNoches(fechaEntrada: Date, fechaSalida: Date): number {
    const msPorDia = 1000 * 60 * 60 * 24;

    // Asegúrate de quitar las horas para evitar resultados inesperados
    const entrada = new Date(fechaEntrada);
    const salida = new Date(fechaSalida);

    entrada.setHours(0, 0, 0, 0);
    salida.setHours(0, 0, 0, 0);

    const diffMs = salida.getTime() - entrada.getTime();
    return Math.floor(diffMs / msPorDia);
  }

  calcularPrecioTotal() : any {
    if (this.habitacionSeleccionada && this.fechas && this.serviciosAdicionales) {
      const noches = this.calcularNoches(this.fechas.fechaEntrada, this.fechas.fechaSalida);
      console.log("noches: "+ noches);

      this.importeTotal  = this.habitacionSeleccionada.precioNoche * noches;

      for (const servicio of this.serviciosContratados) {
        this.importeTotal += servicio.precio;
      }
      console.log("precio total: "+ this.importeTotal);
      return this.importeTotal;
    }
  }

  checkIn() {
    if(this.habitacionSeleccionada && this.fechas && this.cliente){
      this.clientesService.saveCliente(this.cliente).subscribe({
        next: (res1) => {
          console.log("Cliente guardado: "+ res1);
          this.reserva = {
            fechaEntrada: this.fechas.fechaEntrada.toISOString().slice(0, 16),
            fechaSalida: this.fechas.fechaSalida.toISOString().slice(0, 16),
            fechaReserva: new Date(),
            precioTotal: this.calcularPrecioTotal(),
            cliente: res1,
            habitacion: this.habitacionSeleccionada,
            estadosReserva: {
              idEstadoReserva: 1,
            }
          }
          console.log(this.reserva);
          this.reservasService.saveReserva(this.reserva).subscribe({
            next: (res2) => {
              console.log("Reserva realizada: "+ res2);
              this.reservasService.emitirRefresco();
              this.cerrarModal();
            },
            error: (err) => {
              console.log(err);
            }
          })
        },
        error: (err) => {
          console.log(err);
        }
      })

    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['serviciosAdicionales'] && changes['serviciosAdicionales'].currentValue){
      this.obtenerDatosServiciosContratados();
    }
  }
}
