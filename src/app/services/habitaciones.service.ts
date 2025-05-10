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

}
