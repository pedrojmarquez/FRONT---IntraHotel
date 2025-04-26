import { Component } from '@angular/core';
import {AuthTokenService} from "../../services/auth-token.service";

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {

  nombre: String;

  constructor(private authTokenService: AuthTokenService) {
    // console.log(this.authTokenService.getTokenData());
    this.nombre = this.authTokenService.getTokenData().nombre;
  }
}
