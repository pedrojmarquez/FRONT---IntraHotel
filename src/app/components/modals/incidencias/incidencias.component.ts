import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import {FormBuilder, FormGroup} from "@angular/forms";
import {HabitacionesService} from "../../../services/habitaciones.service";
declare var bootstrap: any;


@Component({
  selector: 'app-incidencias',
  templateUrl: './incidencias.component.html',
  styleUrls: ['./incidencias.component.css']
})
export class IncidenciasComponent implements OnInit,AfterViewInit{

  @ViewChild('modalIncidencias') modalElement!: ElementRef;
  modal: any;
  incidenciasForm: FormGroup;
  imagenesSeleccionadas: File[] = [];
  previews: string[] = [];
  @ViewChild('fileInput') fileInput!: ElementRef;
  @Input() habitacionSeleccionada!: any;
  @Output() incidenciacreada = new EventEmitter<any>();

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

  guardarIncidencia() {

    if(this.incidenciasForm.valid){
      this.habitacionesService.crearIncidencia(
        this.habitacionSeleccionada.idHabitacion,
        this.incidenciasForm.get('observaciones')?.value,
        this.imagenesSeleccionadas).subscribe({
        next: () => {
          this.incidenciacreada.emit();
          this.incidenciasForm.reset();
          this.previews = [];
          this.imagenesSeleccionadas = [];
          this.modal.hide();
        },
        error: () => {
          console.log("error");
        }
      })
    }else{
      this.incidenciasForm.markAllAsTouched();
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
        this.previews.push(reader.result as string); // ✅ Asegura acumulación
      };

      reader.readAsDataURL(file);
    });

    // Reinicia el input para permitir volver a elegir las mismas imágenes
    this.fileInput.nativeElement.value = '';
  }



  validadorGenerico(campo: string) {
    return this.incidenciasForm.get(campo)?.invalid && this.incidenciasForm.get(campo)?.touched;
  }

  private crearFormulario() {
    this.incidenciasForm = this.formBuilder.group({
      observaciones: [''],
    });
  }

  // ngOnChanges(changes:SimpleChanges): void {
  //   if(changes['habitacionSeleccionada'] && changes['habitacionSeleccionada'].currentValue){
  //     this.habitacionSeleccionada = changes['habitacionSeleccionada'].currentValue;
  //   }
  // }
}
