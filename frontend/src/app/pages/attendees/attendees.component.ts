import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastService } from '../../services/toast.service';
import { Attendee, Ticket } from '../../models';

@Component({
  selector: 'app-attendees',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="table-card">
      <div class="table-card-header">
        <h5><i class="bi bi-people me-2"></i>Attendees</h5>
        <button class="btn-primary-custom" (click)="openModal()"><i class="bi bi-plus-lg"></i> Add Attendee</button>
      </div>
      <div *ngIf="loading" class="loading-spinner"><div class="spinner"></div> Loading...</div>
      <div *ngIf="!loading && attendees.length===0" class="empty-state"><i class="bi bi-people"></i><p>No attendees found.</p></div>
      <div *ngIf="!loading && attendees.length>0" class="table-responsive">
        <table class="table">
          <thead><tr><th>#</th><th>Full Name</th><th>Email</th><th>Phone</th><th>Ticket</th><th>Event</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let a of attendees">
              <td>{{ a.attendee_id }}</td>
              <td>
                <div style="display:flex;align-items:center;gap:8px;">
                  <div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#7c3aed,#a78bfa);display:flex;align-items:center;justify-content:center;color:#fff;font-size:0.75rem;font-weight:700;">
                    {{ a.full_name.charAt(0).toUpperCase() }}
                  </div>
                  <strong>{{ a.full_name }}</strong>
                </div>
              </td>
              <td>{{ a.email }}</td>
              <td>{{ a.phone || '—' }}</td>
              <td><span *ngIf="a.ticket_type" class="badge-level" [class]="a.ticket_type.toLowerCase()">{{ a.ticket_type }}</span><span *ngIf="!a.ticket_type">—</span></td>
              <td>{{ a.event_name || '—' }}</td>
              <td>
                <button class="btn-icon edit me-1" (click)="openModal(a)"><i class="bi bi-pencil"></i></button>
                <button class="btn-icon delete" (click)="confirmDelete(a)"><i class="bi bi-trash"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="modal-overlay" *ngIf="showModal" (click)="closeOnBackdrop($event)">
      <div class="modal-box">
        <div class="modal-header-custom">
          <h4>{{ editing ? 'Edit Attendee' : 'Add Attendee' }}</h4>
          <button class="close-btn" (click)="closeModal()"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="modal-body-custom">
          <div class="mb-3">
            <label class="form-label">Full Name *</label>
            <input class="form-control" [(ngModel)]="form.full_name" placeholder="Full name">
          </div>
          <div class="mb-3">
            <label class="form-label">Email *</label>
            <input type="email" class="form-control" [(ngModel)]="form.email" placeholder="email@example.com">
          </div>
          <div class="mb-3">
            <label class="form-label">Phone</label>
            <input class="form-control" [(ngModel)]="form.phone" placeholder="Phone number">
          </div>
          <div class="mb-4">
            <label class="form-label">Ticket</label>
            <select class="form-select" [(ngModel)]="form.ticket_id">
              <option [ngValue]="null">— No Ticket —</option>
              <option *ngFor="let t of tickets" [ngValue]="t.ticket_id">{{ t.ticket_type }} — {{ t.event_name }}</option>
            </select>
          </div>
          <div class="d-flex gap-2 justify-content-end">
            <button class="btn btn-light" style="border-radius:8px;" (click)="closeModal()">Cancel</button>
            <button class="btn-primary-custom" (click)="save()" [disabled]="saving">
              {{ saving ? 'Saving...' : (editing ? 'Update' : 'Create') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AttendeesComponent implements OnInit {
  attendees: Attendee[] = [];
  tickets: Ticket[] = [];
  loading = true; showModal = false; editing = false; saving = false;
  form: Partial<Attendee> = {}; editId: number | null = null;

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit() { this.load(); this.api.getTickets().subscribe(t => this.tickets = t); }

  load() {
    this.loading = true;
    this.api.getAttendees().subscribe({ next: d => { this.attendees = d; this.loading = false; }, error: () => this.loading = false });
  }

  openModal(a?: Attendee) {
    this.editing = !!a; this.editId = a?.attendee_id ?? null;
    this.form = a ? { ...a } : {}; this.showModal = true;
  }
  closeModal() { this.showModal = false; this.form = {}; this.editId = null; }
  closeOnBackdrop(e: MouseEvent) { if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.closeModal(); }

  save() {
    if (!this.form.full_name || !this.form.email) { this.toast.show('Full name and email are required', 'error'); return; }
    this.saving = true;
    const obs = this.editing && this.editId ? this.api.updateAttendee(this.editId, this.form) : this.api.createAttendee(this.form);
    obs.subscribe({
      next: () => { this.toast.show(this.editing ? 'Attendee updated!' : 'Attendee added!', 'success'); this.closeModal(); this.load(); this.saving = false; },
      error: (err) => { this.toast.show(err.error?.error || 'Failed to save', 'error'); this.saving = false; }
    });
  }

  confirmDelete(a: Attendee) {
    if (confirm(`Remove "${a.full_name}"?`)) {
      this.api.deleteAttendee(a.attendee_id!).subscribe({
        next: () => { this.toast.show('Attendee removed', 'success'); this.load(); },
        error: (err) => this.toast.show(err.error?.error || 'Delete failed', 'error')
      });
    }
  }
}
