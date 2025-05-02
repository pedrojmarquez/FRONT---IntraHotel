import {Component, OnInit, ViewChild} from '@angular/core';
import {ClientesService} from "../../services/clientes.service";
import {Clientes} from "../../models/clientes";
import {Subscription} from "rxjs";

@Component({
  selector: 'app-recepcion',
  templateUrl: './recepcion.component.html',
  styleUrls: ['./recepcion.component.css']
})
export class RecepcionComponent implements OnInit{
  clientes!: Clientes[];
  @ViewChild('dt') dt: any;
  numRreservas: number=8;

  constructor(private clientesService: ClientesService) {
    this.cargarClientes();
  }

  ngOnInit(): void {

  }

  private cargarClientes() {
    this.clientesService.getClientes().subscribe({
      next: (response) => {
        this.clientes = response;
      },
      error: (error) => {
        console.log(error);
      }
    })
  }
  editarCliente(cliente: Clientes) {
    console.log('Editar', cliente);
    // Aquí pones la lógica para editar
  }

  eliminarCliente(cliente: Clientes) {
    console.log('Eliminar', cliente);
    // Aquí pones la lógica para eliminar
  }
  onGlobalFilter(event: any) {
    this.dt.filterGlobal(event.target.value, 'contains');
  }

}
