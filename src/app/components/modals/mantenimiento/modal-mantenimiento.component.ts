import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild
} from '@angular/core';
import {FormBuilder, FormGroup} from "@angular/forms";
import {HabitacionesService} from "../../../services/habitaciones.service";

declare var bootstrap: any;


@Component({
  selector: 'app-modal-mantenimiento',
  templateUrl: './modal-mantenimiento.component.html',
  styleUrls: ['./modal-mantenimiento.component.css']
})
export class ModalMantenimientoComponent implements AfterViewInit,OnInit {
  @ViewChild('modalMantenimiento') modalElement!: ElementRef;
  modal: any;
  mantenimientoForm: FormGroup;
  imagenesSeleccionadas: File[] = [];
  previews: string[] = [];
  @ViewChild('fileInput') fileInput!: ElementRef;
  @Input() idIncidencia!: number;
  @Input() habitacionSeleccionada!: any;
  @Output() mantenimientoRealizado = new EventEmitter<any>();

  constructor(private habitacionesService: HabitacionesService,
              private formBuilder: FormBuilder) {
  }

  ngOnInit(): void {
    this.crearFormulario();
  }

  ngAfterViewInit(): void {
    if (this.modalElement?.nativeElement) {
      this.modal = new bootstrap.Modal(this.modalElement.nativeElement);
    }  }

  guardarMantenimiento() {
    console.log(this.idIncidencia);

    if(this.mantenimientoForm.valid){
      this.habitacionesService.hacerMantenimiento(this.habitacionSeleccionada.idHabitacion,this.mantenimientoForm.get('observaciones')?.value,this.imagenesSeleccionadas,this.idIncidencia).subscribe({
        next: () => {
          this.mantenimientoRealizado.emit();
          this.mantenimientoForm.reset();
          this.previews = [];
          this.imagenesSeleccionadas = [];
          this.modal.hide();
        },
        error: () => {
          console.log("error");
        }
      })
    }else{
      this.mantenimientoForm.markAllAsTouched();
    }

  }


  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const nuevas = Array.from(input.files);

    // Acumula archivos
    this.imagenesSeleccionadas.push(...nuevas);

    // Previsualiza cada uno de los nuevos
    nuevas.forEach(file => {
      const reader = new FileReader();

      reader.onload = () => {
        this.previews.push(reader.result as string); // Asegura acumulación
      };

      reader.readAsDataURL(file);
    });

    // Reinicia el input para permitir volver a elegir las mismas imágenes
    this.fileInput.nativeElement.value = '';
  }



  validadorGenerico(campo: string) {
    return this.mantenimientoForm.get(campo)?.invalid && this.mantenimientoForm.get(campo)?.touched;
  }

  private crearFormulario() {
    this.mantenimientoForm = this.formBuilder.group({
      observaciones: [''],
    });
  }

  // ngOnChanges(changes:SimpleChanges): void {
  //   if(changes['habitacionSeleccionada'] && changes['habitacionSeleccionada'].currentValue){
  //     this.habitacionSeleccionada = changes['habitacionSeleccionada'].currentValue;
  //   }
  // }
}
