import {EstadoHabitacion} from "./estado-habitacion";
import {Empleado} from "./empleado";

export interface Habitacion {
  idHabitacion?: number;
  numeroHabitacion?: number;
  tipo?: string;
  precioNoche?: number;
  descripcion?: string;
  capacidad?: number;
  estadoHabitacion?: EstadoHabitacion;
  limpiadoPor?: Empleado;
  limpiado?: Date;
  mantenidoPor?: Empleado;
  mantenido?: Date;
}
