import {AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import {ReservasService} from "../../../services/reservas.service";
import Swal from 'sweetalert2';
import {FormBuilder, FormGroup} from "@angular/forms";
import {FacturasService} from "../../../services/facturas.service";
import {MetodoPago} from "../../../models/metodo-pago";
declare var bootstrap: any;

@Component({
  selector: 'app-check-out',
  templateUrl: './check-out.component.html',
  styleUrls: ['./check-out.component.css']
})
export class CheckOutComponent implements OnInit,AfterViewInit{

  @ViewChild('modalCheckout') modalElement!: ElementRef;
  modal: any;
  @Input() reservaSeleccionada!: any;
  checkOutForm: FormGroup;
  metodosPago: MetodoPago[] = [];
  loading = false;

  constructor(private reservasService: ReservasService,
              private formBuilder: FormBuilder,
              private facturasService: FacturasService) {
    this.crearFormulario();
  }

  ngOnInit(): void {
    this.obtenermetodosPago();
  }


  ngAfterViewInit(): void {

    if (this.modalElement?.nativeElement) {
      this.modal = new bootstrap.Modal(this.modalElement.nativeElement);
    }
  }


  checkOut() {
    this.loading = true;
    this.reservasService.chechOut(this.reservaSeleccionada, this.checkOutForm.get('metodoPago')?.value).subscribe({
      next: (response) => {
        this.loading = false;
        this.reservasService.emitirRefresco();
        this.modal.hide();
        const Toast = Swal.mixin({
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
          }
        })
        Toast.fire({
          icon: 'success',
          title: 'Check-out realizado correctamente'
        })
      },
      error: (error) => {
        console.log(error);
          }
    })
  }

  private crearFormulario() {
    this.checkOutForm = this.formBuilder.group({
      metodoPago: ['']
    })
  }

  validadorGenerico(campo: string) {
    return this.checkOutForm.get(campo)?.invalid && this.checkOutForm.get(campo)?.touched;
  }

  private obtenermetodosPago() {
    this.facturasService.getMetodosPago().subscribe({
      next: (response) => {
        this.metodosPago = response;
      },
      error: (error) => {
        console.log(error);
      }
    })
  }
}
