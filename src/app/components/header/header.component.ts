import { Component, OnInit } from '@angular/core';
import { CookieService } from 'ng2-cookies';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {



  constructor(private authService: AuthService,
              private cookieService: CookieService,
              private router: Router) { }



  ngOnInit() {
  }

  cerrarSesion() {
    this.authService.userData = null;
    this.cookieService.deleteAll();
    this.router.navigate(['/login']);
  }




}
