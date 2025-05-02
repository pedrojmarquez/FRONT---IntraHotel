import { Injectable } from '@angular/core';
import {AuthTokenService} from "./auth-token.service";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ReservasService {
ruta: string
  constructor(private authTokenService: AuthTokenService) {
  this.ruta= authTokenService.getApiBaseUrl() + "/reservas";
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

  saveReserva(reserva) :Observable<any>{
    return this.authTokenService.post(this.ruta+"/save", reserva);
  }
}
