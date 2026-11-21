import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgendaItem } from '../../models/agenda-item.model';
import { AgendaListComponent } from './agenda-list.component';

describe('AgendaListComponent', () => {
  let component: AgendaListComponent;
  let fixture: ComponentFixture<AgendaListComponent>;

  const items: AgendaItem[] = [
    {
      id: 1,
      nombre: 'Tarea de prueba',
      descripcion: 'Descripción de prueba',
      categoria: 'Estudios',
      fecha: new Date('2026-11-24'),
      prioridad: 1,
      destacado: false
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendaListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AgendaListComponent);
    fixture.componentRef.setInput('items', items);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
