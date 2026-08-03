import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map } from 'rxjs';

export interface Requirement {
  id: number;
  title: string;
  description: string;
  status: 'Pendiente' | 'En Proceso' | 'Completado';
}

@Injectable({
  providedIn: 'root'
})
export class RequirementService {
  private requirements: Requirement[] = [
    { id: 1, title: 'Diseñar interfaz', description: 'Crear vistas del dashboard', status: 'Completado' },
    { id: 2, title: 'Configurar Docker', description: 'Levantar contenedor web', status: 'Completado' },
    { id: 3, title: 'Formulario Reactivo', description: 'Añadir validaciones', status: 'En Proceso' },
    { id: 4, title: 'Filtros por estado', description: 'Filtrar tabla de tareas', status: 'Pendiente' }
  ];

  private requirementsSubject = new BehaviorSubject<Requirement[]>(this.requirements);
  private filterSubject = new BehaviorSubject<string>('Todos');

  
  requirements$ = combineLatest([
    this.requirementsSubject,
    this.filterSubject
  ]).pipe(
    map(([requirements, filter]) => {
      if (filter === 'Todos') return requirements;
      return requirements.filter(req => req.status === filter);
    })
  );

  filterBy(status: string): void {
    this.filterSubject.next(status);
  }

  addRequirement(requirement: Omit<Requirement, 'id'>) {
    const newId = this.requirements.length > 0 ? Math.max(...this.requirements.map(r => r.id)) + 1 : 1;
    const newReq: Requirement = { id: newId, ...requirement };
    this.requirements.push(newReq);
    this.requirementsSubject.next([...this.requirements]);
  }

  updateStatus(id: number, status: 'Pendiente' | 'En Proceso' | 'Completado') {
    const req = this.requirements.find(r => r.id === id);
    if (req) {
      req.status = status;
      this.requirementsSubject.next([...this.requirements]);
    }
  }
}