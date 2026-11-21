import { AgendaApiItem } from './agenda-api.model';
import { AgendaItem } from './agenda-item.model';

export function adaptarAgendaItem(item: AgendaApiItem): AgendaItem {
  const prioridad = Number(item.prioridad);
  const fecha = new Date(item.fecha);
  const categoria = item.categoria.trim().toLocaleLowerCase('es');

  return {
    id: Number(item.id),
    nombre: item.nombre.trim() || 'Sin nombre',
    descripcion: item.descripcion.trim() || 'Sin descripción',
    categoria: categoria
      ? categoria[0].toLocaleUpperCase('es') + categoria.slice(1)
      : 'Sin categoría',
    fecha: Number.isNaN(fecha.getTime()) ? new Date(0) : fecha,
    prioridad: Number.isFinite(prioridad) ? prioridad : 0,
    destacado: item.destacado ?? false
  };
}