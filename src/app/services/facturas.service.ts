import { Injectable } from '@angular/core';
import {AuthTokenService} from "./auth-token.service";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class FacturasService {

  ruta: string
  constructor(private authTokenService: AuthTokenService) {
    this.ruta = authTokenService.getApiBaseUrl() + "/facturas";
  }

  getMetodosPago() :Observable<any>{
    return this.authTokenService.get(this.ruta+"/metodos_pago");
  }

  descargarFactura(id) :Observable<any>{
    return this.authTokenService.blob(this.ruta+"/"+id+"/descargar");
  }
}
