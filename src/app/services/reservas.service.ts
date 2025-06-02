import { Injectable } from '@angular/core';
import {AuthTokenService} from "./auth-token.service";
import {Observable, Subject} from "rxjs";
import {HttpParams} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class ReservasService {
  ruta: string
  private refrescarTablaSubject = new Subject<void>();
  refrescarTabla$ = this.refrescarTablaSubject.asObservable();

  constructor(private authTokenService: AuthTokenService) {
    this.ruta= authTokenService.getApiBaseUrl() + "/reservas";
  }



  emitirRefresco() {
    this.refrescarTablaSubject.next();
  }
  getReservas() :Observable<any>{
    return this.authTokenService.get(this.ruta);
  }

  getEstadosReservas() :Observable<any>{
    return this.authTokenService.get(this.ruta + "/estados");
  }

  updateReserva(reserva) :Observable<any>{
    return this.authTokenService.put(this.ruta+"/update", reserva);
  }
  updateReservaEstado(reserva) :Observable<any>{
    return this.authTokenService.put(this.ruta+"/updateEstado", reserva);
  }

  saveReserva(reserva) :Observable<any>{
    return this.authTokenService.post(this.ruta+"/save", reserva);
  }

  getServiciosContratados(nombres: string[]): Observable<any> {
    const params = new HttpParams({ fromObject: { nombres } });

    return this.authTokenService.get(this.ruta+"/servicios/contratados?"+params);
  }

  chechOut(reserva,metodoPago: string) :Observable<any>{
    return this.authTokenService.post(this.ruta+"/checkout?metodoPago="+metodoPago, reserva);
  }

  saveReservaServicios(reservaServicios: any[]) :Observable<any> {
    return this.authTokenService.post(this.ruta + "/servicios-contratados/save", reservaServicios);
  }

  getReservasByHabitacion(idHabitacion: number): Observable<any> {
    return this.authTokenService.get(`${this.ruta}/habitacion/${idHabitacion}`);
  }

  getReservasByCliente(idCliente: number): Observable<any> {
    return this.authTokenService.get(`${this.ruta}/cliente/${idCliente}`);
  }

  getFechaMaximaAmpliacion(ihHabitacion: number,fechaSalidaActual:Date): Observable<any> {
    return this.authTokenService.get(`${this.ruta}/habitaciones/${ihHabitacion}/fechaMaximaAmpliacion?fechaSalidaActual=`+fechaSalidaActual);
  }

  getServiciosReserva(idReserva: number): Observable<any> {
    return this.authTokenService.get(`${this.ruta}/${idReserva}/servicios`);
  }

  updateReservaServicios(reservaServicios: any[]) :Observable<any> {
    return this.authTokenService.put(this.ruta + "/servicios-contratados/update", reservaServicios);
  }


  getEstadisticas(): Observable<any> {
    return this.authTokenService.get(this.ruta + "/estadisticas");

  }
}
