import { Injectable } from '@angular/core';
import {AuthTokenService} from "./auth-token.service";
import {Observable} from "rxjs";
import {Clientes} from "../models/clientes";

@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  ruta: string;

  constructor(private authTokenService: AuthTokenService) {
    this.ruta = authTokenService.getApiBaseUrl() + "/clientes";
  }

  getClientes() :Observable<any>{
    return this.authTokenService.get(this.ruta);
  }
  saveCliente(cliente) :Observable<any>{
    return this.authTokenService.post(this.ruta+"/save", cliente);
  }
  getClientesReservaHabitacion(idHabitacion: number) :Observable<any>{
    return this.authTokenService.get(`${this.ruta}/habitacion/${idHabitacion}`);
  }

  getCliente(id: number) :Observable<any>{
    return this.authTokenService.get(`${this.ruta}/${id}`);
  }


}
