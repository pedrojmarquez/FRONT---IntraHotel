import {AfterViewInit, Component, ElementRef, Input, ViewChild} from '@angular/core';
import {Clientes} from "../../../models/clientes";
import {ClientesService} from "../../../services/clientes.service";
import Swal from 'sweetalert2';
declare var bootstrap: any;



@Component({
  selector: 'app-confirmacion',
  templateUrl: './confirmacion.component.html',
  styleUrls: ['./confirmacion.component.css']
})
export class ConfirmacionComponent implements AfterViewInit {

  @ViewChild('modalConfirmacion') modalElement!: ElementRef;
  modal: any;

  @Input() cliente!: Clientes;
  @Input() idHabitacion!: any;

  constructor(private clientesService: ClientesService) {
  }

  ngAfterViewInit(): void {

    if (this.modalElement?.nativeElement) {
      this.modal = new bootstrap.Modal(this.modalElement.nativeElement);
    }
  }
  eliminarCliente() {
    this.clientesService.deleteCliente(this.cliente).subscribe({
      next: (response) => {
        console.log(response);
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
          title: "Cliente eliminado correctamente"
        });
        this.modal.hide();
        window.history.back();
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
}
