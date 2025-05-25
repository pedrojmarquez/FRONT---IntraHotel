import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {ClientesService} from "../../services/clientes.service";
import {Clientes} from "../../models/clientes";
import {Reservas} from "../../models/reservas";
import {ReservasService} from "../../services/reservas.service";

@Component({
  selector: 'app-ficha-cliente',
  templateUrl: './ficha-cliente.component.html',
  styleUrls: ['./ficha-cliente.component.css']
})
export class FichaClienteComponent implements OnInit {

  cliente: any;
  reservas: Reservas[];

  constructor(private route: ActivatedRoute,
              private router: Router,
              private clientesService: ClientesService,
              private reservasService: ReservasService) {
  }

  ngOnInit(): void {
    this.cargarClienteYReservas();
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

}
