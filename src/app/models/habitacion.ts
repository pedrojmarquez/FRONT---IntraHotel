import {EstadoHabitacion} from "./estado-habitacion";

export interface Habitacion {
  idHabitacion?: number;
  numeroHabitacion?: number;
  tipo?: string;
  precioNoche?: number;
  descripcion?: string;
  capacidad?: number;
  estadoHabitacion?: EstadoHabitacion;
}
