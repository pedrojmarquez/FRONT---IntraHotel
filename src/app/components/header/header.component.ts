import { Component, OnInit } from '@angular/core';
import { CookieService } from 'ng2-cookies';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import {AuthTokenService} from "../../services/auth-token.service";

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
rol: string


  constructor(private authService: AuthService,
              private authTokenService: AuthTokenService,
              private cookieService: CookieService,
              private router: Router) {
    this.rol = this.authTokenService.getTokenData().rol[0].authority;
  }



  ngOnInit() {
  }

  cerrarSesion() {
    this.authService.userData = null;
    this.cookieService.deleteAll();
    this.router.navigate(['/login']);
  }




}
