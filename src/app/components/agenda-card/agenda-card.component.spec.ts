import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgendaCardComponent } from './agenda-card.component';
import { AgendaItem } from '../../models/agenda-item.model';

describe('AgendaCardComponent', () => {
  let component: AgendaCardComponent;
  let fixture: ComponentFixture<AgendaCardComponent>;

  const item: AgendaItem = {
    id: 1,
    nombre: 'Tarea de prueba',
    descripcion: 'Descripción de prueba',
    categoria: 'Estudios',
    fecha: new Date('2026-11-24'),
    prioridad: 1,
    destacado: false
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendaCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AgendaCardComponent);
    fixture.componentRef.setInput('item', item);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
