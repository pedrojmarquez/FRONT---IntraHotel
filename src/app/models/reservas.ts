import {Clientes} from "./clientes";
import {Habitacion} from "./habitacion";
import {EstadoReserva} from "./estado-reserva";

export interface Reservas {
  idReserva?: number;
  cliente?: Clientes;
  habitacion?: Habitacion;
  fechaEntrada?: Date;
  fechaSalida?: Date;
  precioTotal?: number;
  estadosReserva?: EstadoReserva;
  fechaReserva?: number;
  idFactura?: number;
}
