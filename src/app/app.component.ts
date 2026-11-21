import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AgendaFilterComponent } from './components/agenda-filter/agenda-filter.component';
import { AgendaListComponent } from './components/agenda-list/agenda-list.component';
import { AgendaItem } from './models/agenda-item.model';
import { AgendaService } from './services/agenda.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AsyncPipe,
    DatePipe,
    AgendaListComponent,
    AgendaFilterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  public title = 'Agenda Personal';

  private readonly agendaService = inject(AgendaService);

  readonly cargando$ = this.agendaService.cargando$;
  readonly error$ = this.agendaService.error$;

  private items: AgendaItem[] = [];
  itemsFiltrados: AgendaItem[] = [];
  private categoriaFiltro = '';

  elementoSeleccionado?: AgendaItem;

  constructor() {
    this.agendaService.items$
      .pipe(takeUntilDestroyed())
      .subscribe((items) => {
        this.items = items;
        this.actualizarLista();
      });

    this.agendaService.cargar();
  }

  aplicarFiltros(filtro: { texto: string; categoria: string }): void {
    this.categoriaFiltro = filtro.categoria;
    this.agendaService.buscar(filtro.texto);
  }

  limpiarFiltros(): void {
    this.categoriaFiltro = '';
    this.elementoSeleccionado = undefined;
    this.agendaService.cargar();
  }

  reintentar(): void {
    this.agendaService.reintentar();
  }

  seleccionarItem(item: AgendaItem): void {
    this.elementoSeleccionado = item;
  }

  private actualizarLista(): void {
    this.itemsFiltrados = this.categoriaFiltro
      ? this.items.filter((item) => item.categoria === this.categoriaFiltro)
      : this.items;

    if (
      this.elementoSeleccionado &&
      !this.itemsFiltrados.some(
        (item) => item.id === this.elementoSeleccionado?.id
      )
    ) {
      this.elementoSeleccionado = undefined;
    }
  }
}