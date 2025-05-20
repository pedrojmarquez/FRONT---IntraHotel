import { Injectable } from '@angular/core';
import {AuthTokenService} from "./auth-token.service";
import {HttpClient} from "@angular/common/http";
import {CookieService} from "ng2-cookies";
import {LoginDTO} from "../models/dto/login-dto";

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  url: string;
  userData: string;


  constructor(private authTokenService: AuthTokenService,
              private http: HttpClient,
              private cookiesService: CookieService) {
    this.url = authTokenService.getApiBaseUrl() + "/auth";
  }


  public login(loginDto: LoginDTO) {
    return this.http.post<any>(this.url + '/login', loginDto,{withCredentials: true});
  }

  public logout() {
    this.cookiesService.deleteAll();
    this.userData = null;
  }

  getUserData() {
    return this.userData;
  }
}
