import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AgendaService } from '../../services/agenda.service';
import { AgendaFilterComponent } from './agenda-filter.component';

describe('AgendaFilterComponent', () => {
  let component: AgendaFilterComponent;
  let fixture: ComponentFixture<AgendaFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendaFilterComponent],
      providers: [
        {
          provide: AgendaService,
          useValue: { comprobarTermino: () => of(true) }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AgendaFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
