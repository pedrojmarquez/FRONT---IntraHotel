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
  @Input() cantidades!: any;
  @Output() reservaEvent = new EventEmitter<any>();
  reserva: any;
  serviciosContratados: any;
  importeTotal: number;
  clienteID: number;
  existente: boolean = false;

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
      this.cantidades.cantidadParking = noches;

      this.importeTotal  = this.habitacionSeleccionada.precioNoche * noches;

      for (const servicio of this.serviciosContratados) {
        switch (servicio.nombre) {
          case 'Desayuno':
            this.importeTotal += this.cantidades.Desayuno * servicio.precio;
            console.log("precio desayuno: "+ this.cantidades.Desayuno * servicio.precio);
            break;
          case 'SPA':
            this.importeTotal += this.cantidades.SPA * servicio.precio;
            console.log("precio spa: "+ this.cantidades.SPA * servicio.precio);
            break;
            case 'Parking':
              this.importeTotal += servicio.precio * noches;
              console.log("precio parking: "+ servicio.precio * noches);
              break;
        }
      }
      console.log("precio total: "+ this.importeTotal);
      return this.importeTotal;
    }
  }

  checkIn() {

    const [dateStrS, timeStrS] = this.fechas.fechaSalida.toLocaleString('sv-SE').split(' ');
    const [dateStrE, timeStrE] = this.fechas.fechaEntrada.toLocaleString('sv-SE').split(' ');


    const fechaEntradaISO = `${dateStrE}T${timeStrE.slice(0, 5)}`;
    const fechaSalidaISO = `${dateStrS}T${timeStrS.slice(0, 5)}`;
    if(this.habitacionSeleccionada && this.fechas && this.cliente){


      //comprovamos que si el cliente existe en la base de datos
      this.clientesService.getClienteByDni(this.cliente.dni).subscribe({
        next: (res) => {
          console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaa");
          console.log(res);
          this.cliente = res;
          this.clienteID = res.idCliente;
          this.reserva = {
            fechaEntrada: fechaEntradaISO,
            fechaSalida: fechaSalidaISO,
            fechaReserva: new Date(),
            precioTotal: this.calcularPrecioTotal(),
            cliente: this.cliente,
            habitacion: this.habitacionSeleccionada,
            estadosReserva: {
              idEstadoReserva: 1,
            }
          }
          console.log(this.reserva);
          this.reservasService.saveReserva(this.reserva).subscribe({
            next: (res2) => {
              console.log("Reserva realizada: "+ res2);
              let reservaServicios = [];
              for (const servicio of this.serviciosContratados) {
                console.log("aaaa"+this.cantidades[servicio.nombre]);
                if(servicio.nombre == "Parking"){
                  this.cantidades.Parking = this.calcularNoches(this.fechas.fechaEntrada, this.fechas.fechaSalida);
                }
                reservaServicios.push({
                  nombreServicio: servicio.nombre,
                  reserva: {
                    idReserva: res2.idReserva
                  },
                  servicio:{
                    idServicio: servicio.idServicio
                  },
                  cantidad: this.cantidades[servicio.nombre],
                  precio: servicio.precio
                })
              }
              console.log(reservaServicios);
              this.reservasService.saveReservaServicios(reservaServicios).subscribe({
                next: (res3) => {
                  console.log("Servicios contratados: "+ res3);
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
        },
        error: (error) => {

          //si no existe lo creamos
          console.log("No existe");
          this.clientesService.saveCliente(this.cliente).subscribe({
            next: (res1) => {
              console.log("Cliente guardado: "+ res1);
              this.reserva = {
                fechaEntrada: fechaEntradaISO,
                fechaSalida: fechaSalidaISO,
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
                  let reservaServicios = [];
                  for (const servicio of this.serviciosContratados) {
                    console.log("aaaa"+this.cantidades[servicio.nombre]);
                    reservaServicios.push({
                      nombreServicio: servicio.nombre,
                      reserva: {
                        idReserva: res2.idReserva
                      },
                      servicio:{
                        idServicio: servicio.idServicio
                      },
                      cantidad: this.cantidades[servicio.nombre],
                      precio: servicio.precio

                    })
                  }

                  console.log(reservaServicios);
                  this.reservasService.saveReservaServicios(reservaServicios).subscribe({
                    next: (res3) => {
                      console.log("Servicios contratados: "+ res3);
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
            },
            error: (err) => {
              console.log(err);
            }
          })
        }
      })
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['serviciosAdicionales'] && changes['serviciosAdicionales'].currentValue  && changes['cantidades'] && changes['cantidades'].currentValue) {
      this.obtenerDatosServiciosContratados();
      console.log(this.cantidades);
    }
  }
}
