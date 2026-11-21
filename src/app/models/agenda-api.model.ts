export interface AgendaApiItem {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  fecha: string;
  prioridad: number;
  destacado?: boolean;
}