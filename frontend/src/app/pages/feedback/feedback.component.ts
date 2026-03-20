import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastService } from '../../services/toast.service';
import { Feedback, Attendee } from '../../models';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="table-card">
      <div class="table-card-header">
        <h5><i class="bi bi-chat-square-text me-2"></i>Feedback</h5>
        <button class="btn-primary-custom" (click)="openModal()"><i class="bi bi-plus-lg"></i> Add Feedback</button>
      </div>
      <div *ngIf="loading" class="loading-spinner"><div class="spinner"></div> Loading...</div>
      <div *ngIf="!loading && feedbacks.length===0" class="empty-state"><i class="bi bi-chat-square-text"></i><p>No feedback found.</p></div>
      <div *ngIf="!loading && feedbacks.length>0" class="table-responsive">
        <table class="table">
          <thead><tr><th>#</th><th>Attendee</th><th>Rating</th><th>Comment</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let f of feedbacks">
              <td>{{ f.feedback_id }}</td>
              <td>{{ f.full_name || '—' }}</td>
              <td>
                <span class="stars">
                  <i *ngFor="let s of starsArr(f.rating)" class="bi bi-star-fill"></i>
                  <i *ngFor="let s of emptyStarsArr(f.rating)" class="bi bi-star" style="color:#d1d5db;"></i>
                </span>
                <span style="font-size:0.8rem;color:#6b7280;margin-left:4px;">({{ f.rating }}/5)</span>
              </td>
              <td style="max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">{{ f.comment || '—' }}</td>
              <td style="font-size:0.8rem;color:#9ca3af;">{{ f.feedback_date | date:'shortDate' }}</td>
              <td>
                <button class="btn-icon edit me-1" (click)="openModal(f)"><i class="bi bi-pencil"></i></button>
                <button class="btn-icon delete" (click)="confirmDelete(f)"><i class="bi bi-trash"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="modal-overlay" *ngIf="showModal" (click)="closeOnBackdrop($event)">
      <div class="modal-box">
        <div class="modal-header-custom">
          <h4>{{ editing ? 'Edit Feedback' : 'Add Feedback' }}</h4>
          <button class="close-btn" (click)="closeModal()"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="modal-body-custom">
          <div class="mb-3">
            <label class="form-label">Attendee *</label>
            <select class="form-select" [(ngModel)]="form.attendee_id">
              <option [ngValue]="null">— Select Attendee —</option>
              <option *ngFor="let a of attendees" [ngValue]="a.attendee_id">{{ a.full_name }} ({{ a.email }})</option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label">Rating (1–5) *</label>
            <div style="display:flex;gap:8px;margin-top:6px;">
              <button *ngFor="let n of [1,2,3,4,5]"
                (click)="form.rating = n"
                [style.color]="(form.rating || 0) >= n ? '#f59e0b' : '#d1d5db'"
                style="background:none;border:none;font-size:1.8rem;cursor:pointer;padding:0;transition:transform 0.1s;"
                [style.transform]="(form.rating || 0) >= n ? 'scale(1.15)' : 'scale(1)'">
                <i class="bi bi-star-fill"></i>
              </button>
            </div>
          </div>
          <div class="mb-4">
            <label class="form-label">Comment</label>
            <textarea class="form-control" [(ngModel)]="form.comment" placeholder="Leave a comment..."></textarea>
          </div>
          <div class="d-flex gap-2 justify-content-end">
            <button class="btn btn-light" style="border-radius:8px;" (click)="closeModal()">Cancel</button>
            <button class="btn-primary-custom" (click)="save()" [disabled]="saving">
              {{ saving ? 'Saving...' : (editing ? 'Update' : 'Submit') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class FeedbackComponent implements OnInit {
  feedbacks: Feedback[] = [];
  attendees: Attendee[] = [];
  loading = true; showModal = false; editing = false; saving = false;
  form: Partial<Feedback> = {}; editId: number | null = null;

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit() { this.load(); this.api.getAttendees().subscribe(a => this.attendees = a); }

  load() {
    this.loading = true;
    this.api.getFeedback().subscribe({ next: d => { this.feedbacks = d; this.loading = false; }, error: () => this.loading = false });
  }

  openModal(f?: Feedback) {
    this.editing = !!f; this.editId = f?.feedback_id ?? null;
    this.form = f ? { ...f } : {}; this.showModal = true;
  }
  closeModal() { this.showModal = false; this.form = {}; this.editId = null; }
  closeOnBackdrop(e: MouseEvent) { if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.closeModal(); }

  save() {
    if (!this.form.attendee_id || !this.form.rating) { this.toast.show('Attendee and rating are required', 'error'); return; }
    this.saving = true;
    const obs = this.editing && this.editId ? this.api.updateFeedback(this.editId, this.form) : this.api.createFeedback(this.form);
    obs.subscribe({
      next: () => { this.toast.show(this.editing ? 'Feedback updated!' : 'Feedback submitted!', 'success'); this.closeModal(); this.load(); this.saving = false; },
      error: (err) => { this.toast.show(err.error?.error || 'Failed to save', 'error'); this.saving = false; }
    });
  }

  confirmDelete(f: Feedback) {
    if (confirm('Delete this feedback?')) {
      this.api.deleteFeedback(f.feedback_id!).subscribe({
        next: () => { this.toast.show('Feedback deleted', 'success'); this.load(); },
        error: (err) => this.toast.show(err.error?.error || 'Delete failed', 'error')
      });
    }
  }

  starsArr(rating: number): number[] { return Array(Math.min(rating, 5)).fill(0); }
  emptyStarsArr(rating: number): number[] { return Array(Math.max(5 - rating, 0)).fill(0); }
}
