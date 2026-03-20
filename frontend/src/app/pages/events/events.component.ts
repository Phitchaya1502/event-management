import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastService } from '../../services/toast.service';
import { Event, Organizer } from '../../models';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="table-card">
      <div class="table-card-header">
        <h5><i class="bi bi-calendar3 me-2 text-purple"></i>Events</h5>
        <button class="btn-primary-custom" (click)="openModal()">
          <i class="bi bi-plus-lg"></i> Add Event
        </button>
      </div>

      <div *ngIf="loading" class="loading-spinner"><div class="spinner"></div> Loading...</div>

      <div *ngIf="!loading && events.length === 0" class="empty-state">
        <i class="bi bi-calendar-x"></i><p>No events found. Add your first event!</p>
      </div>

      <div *ngIf="!loading && events.length > 0" class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>#</th><th>Event Name</th><th>Date</th><th>Organizer</th><th>Description</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let e of events">
              <td>{{ e.event_id }}</td>
              <td><strong>{{ e.event_name }}</strong></td>
              <td>{{ e.event_date | date:'mediumDate' }}</td>
              <td>{{ e.organizer_name || '—' }}</td>
              <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                {{ e.description || '—' }}
              </td>
              <td>
                <button class="btn-icon edit me-1" (click)="openModal(e)" title="Edit"><i class="bi bi-pencil"></i></button>
                <button class="btn-icon delete" (click)="confirmDelete(e)" title="Delete"><i class="bi bi-trash"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal-overlay" *ngIf="showModal" (click)="closeOnBackdrop($event)">
      <div class="modal-box">
        <div class="modal-header-custom">
          <h4>{{ editing ? 'Edit Event' : 'Add New Event' }}</h4>
          <button class="close-btn" (click)="closeModal()"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="modal-body-custom">
          <div class="mb-3">
            <label class="form-label">Event Name *</label>
            <input class="form-control" [(ngModel)]="form.event_name" placeholder="Enter event name">
          </div>
          <div class="mb-3">
            <label class="form-label">Event Date *</label>
            <input type="date" class="form-control" [(ngModel)]="form.event_date">
          </div>
          <div class="mb-3">
            <label class="form-label">Organizer</label>
            <select class="form-select" [(ngModel)]="form.organizer_id">
              <option [ngValue]="null">— Select Organizer —</option>
              <option *ngFor="let o of organizers" [ngValue]="o.organizer_id">{{ o.organizer_name }}</option>
            </select>
          </div>
          <div class="mb-4">
            <label class="form-label">Description</label>
            <textarea class="form-control" [(ngModel)]="form.description" placeholder="Event description"></textarea>
          </div>
          <div class="d-flex gap-2 justify-content-end">
            <button class="btn btn-light" style="border-radius:8px;" (click)="closeModal()">Cancel</button>
            <button class="btn-primary-custom" (click)="save()" [disabled]="saving">
              <span *ngIf="saving" class="spinner" style="width:16px;height:16px;border-width:2px;"></span>
              {{ saving ? 'Saving...' : (editing ? 'Update' : 'Create') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class EventsComponent implements OnInit {
  events: Event[] = [];
  organizers: Organizer[] = [];
  loading = true;
  showModal = false;
  editing = false;
  saving = false;
  form: Partial<Event> = {};
  editId: number | null = null;

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit() {
    this.load();
    this.api.getOrganizers().subscribe(o => this.organizers = o);
  }

  load() {
    this.loading = true;
    this.api.getEvents().subscribe({ next: d => { this.events = d; this.loading = false; }, error: () => this.loading = false });
  }

  openModal(e?: Event) {
    this.editing = !!e;
    this.editId = e?.event_id ?? null;
    this.form = e ? { ...e } : {};
    this.showModal = true;
  }

  closeModal() { this.showModal = false; this.form = {}; this.editId = null; }

  closeOnBackdrop(e: MouseEvent) {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.closeModal();
  }

  save() {
    if (!this.form.event_name || !this.form.event_date) {
      this.toast.show('Event name and date are required', 'error'); return;
    }
    this.saving = true;
    const obs = this.editing && this.editId
      ? this.api.updateEvent(this.editId, this.form)
      : this.api.createEvent(this.form);

    obs.subscribe({
      next: () => {
        this.toast.show(this.editing ? 'Event updated!' : 'Event created!', 'success');
        this.closeModal(); this.load(); this.saving = false;
      },
      error: (err) => { this.toast.show(err.error?.error || 'Failed to save', 'error'); this.saving = false; }
    });
  }

  confirmDelete(e: Event) {
    if (confirm(`Delete "${e.event_name}"?`)) {
      this.api.deleteEvent(e.event_id!).subscribe({
        next: () => { this.toast.show('Event deleted', 'success'); this.load(); },
        error: (err) => this.toast.show(err.error?.error || 'Delete failed', 'error')
      });
    }
  }
}
