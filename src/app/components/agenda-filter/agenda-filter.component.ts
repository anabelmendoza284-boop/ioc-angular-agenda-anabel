import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import {
  AbstractControl,
  AsyncValidatorFn,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { catchError, map, of, switchMap, timer } from 'rxjs';
import { AgendaService } from '../../services/agenda.service';

@Component({
  selector: 'app-agenda-filter',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './agenda-filter.component.html',
  styleUrl: './agenda-filter.component.scss'
})
export class AgendaFilterComponent {
  private readonly agendaService = inject(AgendaService);
  private readonly claveHistorial = 'agenda-busquedas';

  historial: string[] = [];

  readonly filtroForm = new FormGroup({
    texto: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
      asyncValidators: [this.validarTermino()]
    }),
    categoria: new FormControl('', { nonNullable: true })
  });

  @Input()
   set valoresIniciales(valores: { texto: string; categoria: string }) {
   this.filtroForm.patchValue(valores, { emitEvent: false });
   }
  @Output()
  aplicar = new EventEmitter<{ texto: string; categoria: string }>();

  @Output()
  limpiar = new EventEmitter<void>();

  constructor() {
    this.cargarHistorial();
  }

  aplicarFiltro(): void {
    if (this.filtroForm.invalid || this.filtroForm.pending) {
      this.filtroForm.markAllAsTouched();
      return;
    }

    const filtros = this.filtroForm.getRawValue();
    this.guardarEnHistorial(filtros.texto);
    this.aplicar.emit(filtros);
  }

  limpiarFiltro(): void {
    this.filtroForm.reset({ texto: '', categoria: '' });
    this.limpiar.emit();
  }

  seleccionarBusqueda(termino: string): void {
    this.filtroForm.controls.texto.setValue(termino);
    this.filtroForm.controls.texto.markAsTouched();
  }

  private validarTermino(): AsyncValidatorFn {
    return (control: AbstractControl) => {
      const termino = String(control.value ?? '').trim();

      if (termino.length < 3) {
        return of(null);
      }

      return timer(400).pipe(
        switchMap(() => this.agendaService.comprobarTermino(termino)),
        map((hayResultados) =>
          hayResultados ? null : { sinResultados: true }
        ),
        catchError(() => of({ apiNoDisponible: true }))
      );
    };
  }

  private cargarHistorial(): void {
    try {
      const guardado = localStorage.getItem(this.claveHistorial);

      if (guardado) {
        const datos: unknown = JSON.parse(guardado);
        this.historial = Array.isArray(datos)
          ? datos
              .filter((termino): termino is string => typeof termino === 'string')
              .slice(0, 5)
          : [];
      }
    } catch {
      this.historial = [];
    }
  }

  private guardarEnHistorial(termino: string): void {
    const limpio = termino.trim();

    if (!limpio || this.historial[0] === limpio) {
      return;
    }

    this.historial = [
      limpio,
      ...this.historial.filter((anterior) => anterior !== limpio)
    ].slice(0, 5);

    try {
      localStorage.setItem(this.claveHistorial, JSON.stringify(this.historial));
    } catch {
      // Si el navegador bloquea localStorage, la búsqueda aún funciona.
    }
  }
}