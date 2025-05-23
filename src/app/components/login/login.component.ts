import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {LoginDTO} from "../../models/dto/login-dto";
import {AuthService} from "../../services/auth.service";
import {Router} from "@angular/router";
import {CookieService} from "ng2-cookies";
import {AuthTokenService} from "../../services/auth-token.service";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit{
  loginForm: FormGroup;
  invalido: boolean;
  loginDto: LoginDTO;
  rol: string;

  @Output() loginEvent = new EventEmitter<{ email: string, password: string }>();

  constructor(private fb: FormBuilder,
              private authService: AuthService,
              private router: Router,
              private cookiesService: CookieService,
              private authTokenService: AuthTokenService) {
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email;
      const password = this.loginForm.value.password;
      this.loginDto = {email: email, clave: password};
      this.authService.login(this.loginDto).subscribe({
        next: (response) => {
          this.cookiesService.set('SSOPREVJWT', response.token);
          this.authTokenService.setToken();
          this.authService.userData = this.authTokenService.getTokenData().rol[0].authority;
          this.rol = this.authTokenService.getTokenData().rol[0].authority;

          if (this.cookiesService.check('SSOPREVJWT')) {
            switch (this.rol) {
              case "recepcionista":
                this.router.navigate(['/reservas']);
                break;
              case "administrador":
                this.router.navigate(['/reservas']);
                break;
              case "limpieza":
                this.router.navigate(['/limpieza']);
                break;
              case "mantenimiento":
                this.router.navigate(['/mantenimiento']);
                break;
              default:
                this.router.navigate(['/login']);
                break;
            }
            // if(this.authTokenService.getTokenData().rol[0].authority == "administrador"){
            //   this.router.navigate(['/recepcion']);
            // }
          }
        },
        error: (error) => {
          this.invalido = true;
        }
      })
    }
  }

  ngOnInit(): void {
    this.crearFormulario();
  }

  private crearFormulario() {
    this.loginForm = this.fb.group({
      email: ['', [ Validators.email]],
      password: ['']
    });
  }
}
