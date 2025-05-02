import {Component, ViewChild} from '@angular/core';
import {Clientes} from "../../models/clientes";
import {ClientesService} from "../../services/clientes.service";

@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.css']
})
export class ClientesComponent {
  clientes!: Clientes[];
  @ViewChild('dt') dt: any;

  constructor(private clientesService: ClientesService) {
    this.cargarClientes();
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
