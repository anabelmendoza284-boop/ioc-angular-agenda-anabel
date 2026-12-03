import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { AgendaFilterComponent } from '../../components/agenda-filter/agenda-filter.component';
import { AgendaListComponent } from '../../components/agenda-list/agenda-list.component';
import { AgendaItem } from '../../models/agenda-item.model';
import { AgendaService } from '../../services/agenda.service';

@Component({
  selector: 'app-agenda-page',
  standalone: true,
  imports: [AsyncPipe, DatePipe, AgendaListComponent, AgendaFilterComponent],
  templateUrl: './agenda-page.component.html',
  styleUrl: './agenda-page.component.scss',
})
export class AgendaPageComponent {
  public title = 'Agenda Personal';

  private readonly agendaService = inject(AgendaService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly cargando$ = this.agendaService.cargando$;
  readonly error$ = this.agendaService.error$;

  private items: AgendaItem[] = [];
  itemsFiltrados: AgendaItem[] = [];
  filtrosIniciales = { texto: '', categoria: '' };
  private categoriaFiltro = '';

  elementoSeleccionado?: AgendaItem;

  constructor() {
    this.agendaService.items$
      .pipe(takeUntilDestroyed())
      .subscribe((items) => {
        this.items = items;
        this.actualizarLista();
      });

    this.route.queryParamMap
      .pipe(takeUntilDestroyed())
      .subscribe((params) => {
        const valores = {
          texto: params.get('q') ?? '',
          categoria: params.get('categoria') ?? '',
        };

        this.filtrosIniciales = valores;
        this.categoriaFiltro = valores.categoria;
        this.agendaService.buscar(valores.texto);
      });
  }

  aplicarFiltros(filtro: { texto: string; categoria: string }): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: filtro.texto.trim() || null,
        categoria: filtro.categoria || null,
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  limpiarFiltros(): void {
    this.categoriaFiltro = '';
    this.elementoSeleccionado = undefined;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: null, categoria: null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  reintentar(): void {
    this.agendaService.reintentar();
  }

  seleccionarItem(item: AgendaItem): void {
    this.router.navigate(['/agenda', item.id], {
      queryParamsHandling: 'preserve',
    });
  }

  private actualizarLista(): void {
    this.itemsFiltrados = this.categoriaFiltro
      ? this.items.filter((item) => item.categoria === this.categoriaFiltro)
      : this.items;

    if (
      this.elementoSeleccionado &&
      !this.itemsFiltrados.some(
        (item) => item.id === this.elementoSeleccionado?.id,
      )
    ) {
      this.elementoSeleccionado = undefined;
    }
  }
}
