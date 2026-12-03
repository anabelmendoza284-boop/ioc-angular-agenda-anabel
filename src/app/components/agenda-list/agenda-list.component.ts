import { Component, ChangeDetectionStrategy, EventEmitter, Input, Output, } from '@angular/core';
import { AgendaItem } from '../../models/agenda-item.model';
import { AgendaCardComponent } from '../agenda-card/agenda-card.component';
import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-agenda-list',
  standalone: true,
  imports: [AgendaCardComponent,ScrollingModule],
  templateUrl: './agenda-list.component.html',
  styleUrl: './agenda-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendaListComponent {

  @Input({ required: true })
  items: AgendaItem[] = [];

  @Output()
  seleccionar = new EventEmitter<AgendaItem>();

  seleccionarItem(item: AgendaItem): void {
    this.seleccionar.emit(item);
  }

}