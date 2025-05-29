import {LOCALE_ID, NgModule} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {HttpClient, HttpClientModule} from "@angular/common/http";
import {AuthTokenService} from "./services/auth-token.service";
import {CookieService} from "ng2-cookies";
import { RecepcionComponent } from './components/recepcion/recepcion.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';

import {RouterModule} from "@angular/router";

import {CommonModule, DatePipe, NgOptimizedImage} from "@angular/common";
import {TableModule} from "primeng/table";
import {ButtonModule} from "primeng/button";
import { ReservasComponent } from './components/reservas/reservas.component';
import { ClientesComponent } from './components/clientes/clientes.component';
import {KnobModule} from "primeng/knob";
import { HabitacionesComponent } from './components/habitaciones/habitaciones.component';
import { CheckInComponent } from './components/modals/check-in/check-in.component';
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import {ToastModule} from "primeng/toast";
import {OverlayPanelModule} from "primeng/overlaypanel";
import {DialogModule} from "primeng/dialog";
import {AvatarModule} from "primeng/avatar";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {ListboxModule} from "primeng/listbox";
import {InputTextModule} from "primeng/inputtext";
import { MessageService } from 'primeng/api';
import { TimelineModule } from 'primeng/timeline';
import { SeleccionHabitacionComponent } from './components/modals/seleccion-habitacion/seleccion-habitacion.component';
import { ResumenComponent } from './components/modals/resumen/resumen.component';
import {CalendarModule} from "primeng/calendar";
import { CheckOutComponent } from './components/modals/check-out/check-out.component';
import { LimpiezaComponent } from './components/limpieza/limpieza.component';
import { IncidenciasComponent } from './components/modals/incidencias/incidencias.component';
import { MantenimientoComponent } from './components/mantenimiento/mantenimiento.component';
import { FichaHabitacionComponent } from './components/ficha-habitacion/ficha-habitacion.component';
import { FichaClienteComponent } from './components/ficha-cliente/ficha-cliente.component';
import { ConfirmacionComponent } from './components/modals/confirmacion/confirmacion.component';
import { EditarReservaComponent } from './components/modals/editar-reserva/editar-reserva.component';
import {ModalMantenimientoComponent} from "./components/modals/mantenimiento/modal-mantenimiento.component";

registerLocaleData(localeEs, 'es');

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RecepcionComponent,
    HeaderComponent,
    FooterComponent,
    ReservasComponent,
    ClientesComponent,
    HabitacionesComponent,
    CheckInComponent,
    SeleccionHabitacionComponent,
    ResumenComponent,
    CheckOutComponent,
    LimpiezaComponent,
    IncidenciasComponent,
    MantenimientoComponent,
    FichaHabitacionComponent,
    FichaClienteComponent,
    ConfirmacionComponent,
    EditarReservaComponent,
    ModalMantenimientoComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    TableModule,
    ButtonModule,
    CommonModule,
    KnobModule,
    ToastModule,
    OverlayPanelModule,
    DialogModule,
    AvatarModule,
    BrowserAnimationsModule,
    ListboxModule,
    InputTextModule,
    TimelineModule,
    CalendarModule,
    NgOptimizedImage,

  ],
  providers: [
    AuthTokenService,
    HttpClient,
    MessageService,
    CookieService,
    { provide: LOCALE_ID, useValue: 'es' }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
