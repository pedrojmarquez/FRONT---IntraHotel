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
import { AuthGuard } from './guards/auth.guard';


const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'reservas', component: ReservasComponent, canActivate: [AuthGuard] },
  { path: 'clientes', component: ClientesComponent, canActivate: [AuthGuard] },
  { path: 'habitaciones', component: HabitacionesComponent, canActivate: [AuthGuard] },
  { path: 'limpieza', component: LimpiezaComponent, canActivate: [AuthGuard] },
  { path: 'mantenimiento', component: MantenimientoComponent, canActivate: [AuthGuard] },
  { path: 'habitaciones/:id', component: FichaHabitacionComponent, canActivate: [AuthGuard] },
  { path: 'cliente/:id', component: FichaClienteComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
