import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { AgendaItem } from '../../models/agenda-item.model';
import { AgendaService } from '../../services/agenda.service';

@Component({
  selector: 'app-agenda-detail',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './agenda-detail.component.html',
  styleUrl: './agenda-detail.component.scss',
})
export class AgendaDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly agendaService = inject(AgendaService);

  readonly item = signal<AgendaItem | undefined>(undefined);
  readonly tabActiva = signal<'resumen' | 'descripcion'>('resumen');

  constructor() {
    this.route.queryParamMap
  .pipe(takeUntilDestroyed())
  .subscribe((params) => {
    this.tabActiva.set(
      params.get('tab') === 'descripcion' ? 'descripcion' : 'resumen',
    );
  });
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const id = params.get('id');
          return id
            ? this.agendaService
                .obtenerPorId(id)
                .pipe(catchError(() => of(undefined)))
            : of(undefined);
        }),
        takeUntilDestroyed(),
      )
      .subscribe((item) => {
        this.item.set(item);
      });
  }
}

