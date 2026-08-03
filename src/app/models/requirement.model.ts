export interface Requirement {
  id: number;
  title: string;
  description: string;
  status: 'Pendiente' | 'En Proceso' | 'Completado';
}