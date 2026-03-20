import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastService } from '../../services/toast.service';
import { Ticket, Event } from '../../models';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="table-card">
      <div class="table-card-header">
        <h5><i class="bi bi-ticket-perforated me-2"></i>Tickets</h5>
        <button class="btn-primary-custom" (click)="openModal()"><i class="bi bi-plus-lg"></i> Add Ticket</button>
      </div>
      <div *ngIf="loading" class="loading-spinner"><div class="spinner"></div> Loading...</div>
      <div *ngIf="!loading && tickets.length===0" class="empty-state"><i class="bi bi-ticket-perforated"></i><p>No tickets found.</p></div>
      <div *ngIf="!loading && tickets.length>0" class="table-responsive">
        <table class="table">
          <thead><tr><th>#</th><th>Type</th><th>Event</th><th>Price</th><th>Quantity</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let t of tickets">
              <td>{{ t.ticket_id }}</td>
              <td><span class="badge-level" [class]="t.ticket_type.toLowerCase()">{{ t.ticket_type }}</span></td>
              <td>{{ t.event_name || '—' }}</td>
              <td>฿{{ t.price | number:'1.2-2' }}</td>
              <td>{{ t.quantity }}</td>
              <td>
                <button class="btn-icon edit me-1" (click)="openModal(t)"><i class="bi bi-pencil"></i></button>
                <button class="btn-icon delete" (click)="confirmDelete(t)"><i class="bi bi-trash"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="modal-overlay" *ngIf="showModal" (click)="closeOnBackdrop($event)">
      <div class="modal-box">
        <div class="modal-header-custom">
          <h4>{{ editing ? 'Edit Ticket' : 'Add Ticket' }}</h4>
          <button class="close-btn" (click)="closeModal()"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="modal-body-custom">
          <div class="mb-3">
            <label class="form-label">Ticket Type *</label>
            <select class="form-select" [(ngModel)]="form.ticket_type">
              <option value="">— Select Type —</option>
              <option value="VIP">VIP</option>
              <option value="General">General</option>
              <option value="Student">Student</option>
              <option value="Early Bird">Early Bird</option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label">Event *</label>
            <select class="form-select" [(ngModel)]="form.event_id">
              <option [ngValue]="null">— Select Event —</option>
              <option *ngFor="let e of events" [ngValue]="e.event_id">{{ e.event_name }}</option>
            </select>
          </div>
          <div class="row mb-3">
            <div class="col">
              <label class="form-label">Price (฿)</label>
              <input type="number" class="form-control" [(ngModel)]="form.price" min="0" placeholder="0.00">
            </div>
            <div class="col">
              <label class="form-label">Quantity</label>
              <input type="number" class="form-control" [(ngModel)]="form.quantity" min="1" placeholder="100">
            </div>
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
export class TicketsComponent implements OnInit {
  tickets: Ticket[] = [];
  events: Event[] = [];
  loading = true; showModal = false; editing = false; saving = false;
  form: Partial<Ticket> = {}; editId: number | null = null;

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit() { this.load(); this.api.getEvents().subscribe(e => this.events = e); }

  load() {
    this.loading = true;
    this.api.getTickets().subscribe({ next: d => { this.tickets = d; this.loading = false; }, error: () => this.loading = false });
  }

  openModal(t?: Ticket) {
    this.editing = !!t; this.editId = t?.ticket_id ?? null;
    this.form = t ? { ...t } : {}; this.showModal = true;
  }
  closeModal() { this.showModal = false; this.form = {}; this.editId = null; }
  closeOnBackdrop(e: MouseEvent) { if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.closeModal(); }

  save() {
    if (!this.form.ticket_type || !this.form.event_id) { this.toast.show('Ticket type and event are required', 'error'); return; }
    this.saving = true;
    const obs = this.editing && this.editId ? this.api.updateTicket(this.editId, this.form) : this.api.createTicket(this.form);
    obs.subscribe({
      next: () => { this.toast.show(this.editing ? 'Ticket updated!' : 'Ticket created!', 'success'); this.closeModal(); this.load(); this.saving = false; },
      error: (err) => { this.toast.show(err.error?.error || 'Failed to save', 'error'); this.saving = false; }
    });
  }

  confirmDelete(t: Ticket) {
    if (confirm(`Delete "${t.ticket_type}" ticket?`)) {
      this.api.deleteTicket(t.ticket_id!).subscribe({
        next: () => { this.toast.show('Ticket deleted', 'success'); this.load(); },
        error: (err) => this.toast.show(err.error?.error || 'Delete failed', 'error')
      });
    }
  }
}
