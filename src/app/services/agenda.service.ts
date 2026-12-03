import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  Subject,
  catchError,
  defer,
  finalize,
  map,
  of,
  switchMap,
  tap,
  throwError
} from 'rxjs';
import { AgendaApiItem } from '../models/agenda-api.model';
import { adaptarAgendaItem } from '../models/agenda-item.adapter';
import { AgendaItem } from '../models/agenda-item.model';
import { AGENDA_API_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class AgendaService {
  private readonly http = inject(HttpClient);
  private readonly solicitudesBusqueda = new Subject<string>();
  private ultimoTermino = '';

  private readonly itemsSubject = new BehaviorSubject<AgendaItem[]>([]);
  readonly items$ = this.itemsSubject.asObservable();

  private readonly cargandoSubject = new BehaviorSubject(false);
  readonly cargando$ = this.cargandoSubject.asObservable();

  private readonly errorSubject = new BehaviorSubject<string | null>(null);
  readonly error$ = this.errorSubject.asObservable();

  constructor() {
    this.solicitudesBusqueda
      .pipe(
        tap((termino) => {
          this.ultimoTermino = termino;
        }),
        switchMap((termino) =>
          defer(() => {
            this.cargandoSubject.next(true);
            this.errorSubject.next(null);

            return this.http.get<AgendaApiItem[]>(AGENDA_API_URL).pipe(
              map((respuesta) => respuesta.map(adaptarAgendaItem)),
              map((items) => this.filtrar(items, termino)),
              tap((items) => this.itemsSubject.next(items)),
              catchError(() => {
                this.errorSubject.next(
                  'No se pudieron cargar las tareas. Comprueba que la API está activa.'
                );
                this.itemsSubject.next([]);
                return of([] as AgendaItem[]);
              }),
              finalize(() => this.cargandoSubject.next(false))
            );
          })
        )
      )
      .subscribe();
  }

  cargar(): void {
  this.solicitudesBusqueda.next('');
}

obtenerPorId(id: string): Observable<AgendaItem> {
  return this.http
    .get<AgendaApiItem>(`${AGENDA_API_URL}/${id}`, { cache: 'no-store' })
    .pipe(map(adaptarAgendaItem));
}

buscar(termino: string): void {
  this.solicitudesBusqueda.next(termino);
}

  reintentar(): void {
    this.solicitudesBusqueda.next(this.ultimoTermino);
  }

  crear(datos: Omit<AgendaApiItem, 'id'>): Observable<AgendaItem> {
    this.cargandoSubject.next(true);
    this.errorSubject.next(null);

    return this.http.post<AgendaApiItem>(AGENDA_API_URL, datos).pipe(
      map(adaptarAgendaItem),
      tap((nuevoItem) => {
        this.itemsSubject.next([...this.itemsSubject.value, nuevoItem]);
      }),
      catchError((error: unknown) => {
        this.errorSubject.next('No se pudo guardar la tarea.');
        return throwError(() => error);
      }),
      finalize(() => this.cargandoSubject.next(false))
    );
  }

  comprobarTermino(termino: string): Observable<boolean> {
    const consulta = termino.trim().toLocaleLowerCase('es');

    return this.http.get<AgendaApiItem[]>(AGENDA_API_URL).pipe(
      map((respuesta) =>
        respuesta
          .map(adaptarAgendaItem)
          .some((item) =>
            `${item.nombre} ${item.descripcion}`
              .toLocaleLowerCase('es')
              .includes(consulta)
          )
      ),
      catchError(() => of(false))
    );
  }

  private filtrar(items: AgendaItem[], termino: string): AgendaItem[] {
    const consulta = termino.trim().toLocaleLowerCase('es');

    if (!consulta) {
      return items;
    }

    return items.filter((item) =>
      `${item.nombre} ${item.descripcion}`
        .toLocaleLowerCase('es')
        .includes(consulta)
    );
  }
}