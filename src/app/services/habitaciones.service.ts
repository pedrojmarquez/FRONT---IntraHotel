import { Injectable } from '@angular/core';
import {AuthTokenService} from "./auth-token.service";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class HabitacionesService {

  ruta: string
  tiposHabitaciones: string[];
  constructor(private authTokenService: AuthTokenService) {
    this.ruta = authTokenService.getApiBaseUrl() + "/habitaciones";
    this.tiposHabitaciones = ["Individual", "Doble", "Suite"];
  }

  getHabitacionesDisponibles(fechaEntrada, fechaSalida,tipo?, capacidad?) :Observable<any>{
    let params = `?fechaEntrada=${fechaEntrada}&fechaSalida=${fechaSalida}`;

    if (tipo) {
      params += `&tipo=${encodeURIComponent(tipo)}`;
    }

    if (capacidad != null) {
      params += `&capacidad=${capacidad}`;
    }

    return this.authTokenService.get(`${this.ruta}/disponibles${params}`);
  }

  getHabitacionesLimpieza(planta?: number) :Observable<any>{
    if (planta) {
      return this.authTokenService.get(`${this.ruta}/limpieza?planta=${planta}`);
    }
    return this.authTokenService.get(`${this.ruta}/limpieza`);
  }

  limpiarHabitaciones(habitaciones: any[]) :Observable<any>{
    return this.authTokenService.post(`${this.ruta}/limpiar`, habitaciones);
  }

  crearIncidencia(idHabitacion: number, observaciones: string,imagenes) :Observable<any>{
    let formData = new FormData();
    formData.append('observaciones', observaciones);
    for (let i = 0; i < imagenes.length; i++) {
      formData.append('imagenes', imagenes[i]);
    }
    return this.authTokenService.postFile(`${this.ruta}/${idHabitacion}/incidencias`, formData);
  }

  hacerMantenimiento(idHabitacion: number, observaciones: string,imagenes,idIncidencia: number) :Observable<any>{
    let formData = new FormData();
    formData.append('observaciones', observaciones);
    for (let i = 0; i < imagenes.length; i++) {
      formData.append('imagenes', imagenes[i]);
    }
    return this.authTokenService.postFile(`${this.ruta}/${idHabitacion}/mantenimiento/${idIncidencia}`, formData);
  }

  buscadorHabitaciones(busqueda: any) :Observable<any>{
    return this.authTokenService.post(`${this.ruta}/buscar`, busqueda);
  }
  getHabitacionId(id: number) :Observable<any>{
    return this.authTokenService.get(`${this.ruta}/${id}`);
  }

  saveLogLimpiezaDiaria(logLimpiezaDiaria, idHabitacion) :Observable<any>{
    return this.authTokenService.post(`${this.ruta}/limpieza-diaria/${idHabitacion}`, logLimpiezaDiaria);
  }

  getHabitacionesMantenimiento(planta?: number) :Observable<any>{
    if (planta) {
      return this.authTokenService.get(`${this.ruta}/mantenimiento?planta=${planta}`);
    }
    return this.authTokenService.get(`${this.ruta}/mantenimiento`);
  }

  getImagenesIncidencias(idHabitacion: number) :Observable<any>{
    return this.authTokenService.get(`${this.ruta}/${idHabitacion}/imagenes-incidencias`);
  }

  getUltimoLimpiadorDiario(idHabitacion: number): Observable<any> {
    return this.authTokenService.get(`${this.ruta}/limpieza-diaria/${idHabitacion}/limpiado-por`);

  }
}
