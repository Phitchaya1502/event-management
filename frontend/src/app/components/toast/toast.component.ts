import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container-custom">
      <div *ngFor="let t of (toastService.toasts | async)"
           class="toast-item" [class]="t.type">
        <i class="toast-icon bi"
           [class.bi-check-circle-fill]="t.type==='success'"
           [class.bi-x-circle-fill]="t.type==='error'"
           [class.bi-info-circle-fill]="t.type==='info'"></i>
        <span>{{ t.message }}</span>
        <button class="toast-close" (click)="toastService.remove(t.id)">
          <i class="bi bi-x"></i>
        </button>
      </div>
    </div>
  `
})
export class ToastComponent {
  constructor(public toastService: ToastService) {}
}
