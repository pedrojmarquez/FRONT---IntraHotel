import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {LoginComponent} from "./components/login/login.component";
import {RecepcionComponent} from "./components/recepcion/recepcion.component";
import {ReservasComponent} from "./components/reservas/reservas.component";
import {ClientesComponent} from "./components/clientes/clientes.component";
import {HabitacionesComponent} from "./components/habitaciones/habitaciones.component";
import {LimpiezaComponent} from "./components/limpieza/limpieza.component";
import {MantenimientoComponent} from "./components/mantenimiento/mantenimiento.component";
import {FichaHabitacionComponent} from "./components/ficha-habitacion/ficha-habitacion.component";
import {FichaClienteComponent} from "./components/ficha-cliente/ficha-cliente.component";

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'reservas', component: ReservasComponent },
  { path: 'clientes', component: ClientesComponent },
  { path: 'habitaciones', component: HabitacionesComponent },
  { path: 'limpieza', component: LimpiezaComponent },
  { path: 'mantenimiento', component: MantenimientoComponent },
  { path: 'habitaciones/:id', component: FichaHabitacionComponent },
  { path: 'cliente/:id', component: FichaClienteComponent },
  {path: '**', component: LoginComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
