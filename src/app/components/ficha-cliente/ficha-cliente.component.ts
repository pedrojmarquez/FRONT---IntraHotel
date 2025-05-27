import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {ClientesService} from "../../services/clientes.service";
import {Clientes} from "../../models/clientes";
import {Reservas} from "../../models/reservas";
import {ReservasService} from "../../services/reservas.service";
import {NgForm} from "@angular/forms";
import Swal from 'sweetalert2';


@Component({
  selector: 'app-ficha-cliente',
  templateUrl: './ficha-cliente.component.html',
  styleUrls: ['./ficha-cliente.component.css']
})
export class FichaClienteComponent implements OnInit ,AfterViewInit{

  cliente: Clientes;
  reservas: Reservas[];
  editar: boolean = false;
  clienteModificado: Clientes;
  @ViewChild('formCliente') formCliente!: NgForm;
  idHabitacion: any;


  constructor(private route: ActivatedRoute,
              private router: Router,
              private clientesService: ClientesService,
              private reservasService: ReservasService) {
  }

  ngOnInit(): void {
    this.cargarClienteYReservas();
  }

  ngAfterViewInit(): void {
  }

  volver() {
    window.history.back();
  }

  private cargarClienteYReservas() {
    this.clientesService.getCliente(this.route.snapshot.params['id']).subscribe({
      next: (response) => {
        this.cliente = response;
        this.reservasService.getReservasByCliente(response.idCliente).subscribe({
          next: (response) => {
            this.reservas = response;
            this.clienteModificado = this.cliente;
            console.log(response);
          },
          error: (error) => {
            console.log(error);
          }
        })
        console.log(response);
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  modificarCliente() {
    if (this.formCliente.valid) {
      this.clientesService.updateCliente(this.clienteModificado).subscribe({
        next: (response) => {
          console.log(response);
          this.editar = false;
          this.cargarClienteYReservas();
          const Toast = Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
              toast.onmouseenter = Swal.stopTimer;
              toast.onmouseleave = Swal.resumeTimer;
            }
          });
          Toast.fire({
            icon: "success",
            title: "Cliente modificado correctamente"
          });
        },
        error: (error) => {
          console.log(error);
        }
      })
    }else{
      this.formCliente.form.markAllAsTouched();
    }
  }

  eliminarCliente() {

  }

  cancelarEdicion() {
    this.editar = false;
    this.cargarClienteYReservas()
  }
}
