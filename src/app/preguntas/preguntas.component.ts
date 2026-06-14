import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IPregunta } from '../interfaces/ipregunta';
import { PreguntasService } from '../services/preguntas.service';

@Component({
  selector: 'app-preguntas',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './preguntas.component.html',
  styleUrl: './preguntas.component.css'
})
export class PreguntasComponent implements OnInit {
  private service = inject(PreguntasService);
  private fb = inject(FormBuilder);

  lista: IPregunta[] = [];
  pregForm!: FormGroup;
  mostrarFormulario = false;
  editandoId: number | null = null;

  ngOnInit(): void {
    this.cargarPreguntas();
    this.inicializarFormulario();
  }

  cargarPreguntas(): void {
    this.service.todos().subscribe({
      next: (data) => {
        this.lista = data;
      }
    });
  }

  inicializarFormulario(): void {
    this.pregForm = this.fb.group({
      enunciado: ['', [Validators.required, Validators.minLength(10)]],
      orden: [1, [Validators.required, Validators.min(1)]],
      peso: [5, [Validators.required, Validators.min(1), Validators.max(100)]],
      descripcion: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  guardar(): void {
    if (this.pregForm.valid) {
      const datosForm = this.pregForm.value;

      if (this.editandoId !== null) {
        // Modo Edición
        const preguntaActualizada: IPregunta = {
          id: this.editandoId,
          ...datosForm
        };
        this.service.actualizar(preguntaActualizada).subscribe({
          next: () => {
            this.cargarPreguntas();
            this.cancelarEdicion();
          }
        });
      } else {
        // Modo Creación
        this.service.agregar(datosForm).subscribe({
          next: () => {
            this.cargarPreguntas();
            this.pregForm.reset({ orden: 1, peso: 5 });
            this.mostrarFormulario = false;
          }
        });
      }
    }
  }

  editar(pregunta: IPregunta): void {
    this.editandoId = pregunta.id;
    this.mostrarFormulario = true;
    this.pregForm.patchValue({
      enunciado: pregunta.enunciado,
      orden: pregunta.orden,
      peso: pregunta.peso,
      descripcion: pregunta.descripcion
    });
  }

  cancelarEdicion(): void {
    this.editandoId = null;
    this.mostrarFormulario = false;
    this.pregForm.reset({ orden: 1, peso: 5 });
  }

  eliminar(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar esta pregunta?')) {
      this.service.eliminar(id).subscribe({
        next: (exito) => {
          if (exito) {
            this.cargarPreguntas();
            if (this.editandoId === id) {
              this.cancelarEdicion();
            }
          }
        }
      });
    }
  }

  toggleFormulario(): void {
    if (this.mostrarFormulario) {
      this.cancelarEdicion();
    } else {
      this.mostrarFormulario = true;
    }
  }
}
