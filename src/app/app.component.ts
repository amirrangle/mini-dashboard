import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { Requirement } from './models/requirement.model';
import { RequirementService } from './services/requirement.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.css'
})
export class AppComponent {
  private fb = inject(FormBuilder);
  private requirementService = inject(RequirementService);

  title = 'mini-dashboard';

  requirementForm: FormGroup = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    status: ['Pendiente', Validators.required]
  });

  private filterSubject = new BehaviorSubject<string>('Todos');
  selectedFilter = 'Todos';

  requirements$: Observable<Requirement[]> = combineLatest([
    this.requirementService.requirements$,
    this.filterSubject
  ]).pipe(
    map(([requirements, filter]) => {
      if (filter === 'Todos') {
        return requirements;
      }
      return requirements.filter(req => req.status === filter);
    })
  );

  onSubmit(): void {
    if (this.requirementForm.valid) {
      const newReq: Omit<Requirement, 'id'> = this.requirementForm.value;
      this.requirementService.addRequirement(newReq);
      this.requirementForm.reset({ status: 'Pendiente' });
    }
  }

  changeStatus(id: number, event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const newStatus = selectElement.value as 'Pendiente' | 'En Proceso' | 'Completado';
    this.requirementService.updateStatus(id, newStatus);
  }

  filterBy(status: string): void {
    this.selectedFilter = status;
    this.filterSubject.next(status);
  }
}