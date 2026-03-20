import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastService } from '../../services/toast.service';
import { Schedule, Event } from '../../models';

@Component({
  selector: 'app-schedules',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="table-card">
      <div class="table-card-header">
        <h5><i class="bi bi-clock me-2"></i>Schedules</h5>
        <button class="btn-primary-custom" (click)="openModal()"><i class="bi bi-plus-lg"></i> Add Schedule</button>
      </div>
      <div *ngIf="loading" class="loading-spinner"><div class="spinner"></div> Loading...</div>
      <div *ngIf="!loading && schedules.length===0" class="empty-state"><i class="bi bi-clock"></i><p>No schedules found.</p></div>
      <div *ngIf="!loading && schedules.length>0" class="table-responsive">
        <table class="table">
          <thead><tr><th>#</th><th>Activity</th><th>Event</th><th>Start</th><th>End</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let s of schedules">
              <td>{{ s.schedule_id }}</td>
              <td><strong>{{ s.activity_name }}</strong></td>
              <td>{{ s.event_name || '—' }}</td>
              <td>{{ s.start_time }}</td>
              <td>{{ s.end_time }}</td>
              <td>
                <button class="btn-icon edit me-1" (click)="openModal(s)"><i class="bi bi-pencil"></i></button>
                <button class="btn-icon delete" (click)="confirmDelete(s)"><i class="bi bi-trash"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="modal-overlay" *ngIf="showModal" (click)="closeOnBackdrop($event)">
      <div class="modal-box">
        <div class="modal-header-custom">
          <h4>{{ editing ? 'Edit Schedule' : 'Add Schedule' }}</h4>
          <button class="close-btn" (click)="closeModal()"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="modal-body-custom">
          <div class="mb-3">
            <label class="form-label">Activity Name *</label>
            <input class="form-control" [(ngModel)]="form.activity_name" placeholder="Activity name">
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
              <label class="form-label">Start Time</label>
              <input type="time" class="form-control" [(ngModel)]="form.start_time">
            </div>
            <div class="col">
              <label class="form-label">End Time</label>
              <input type="time" class="form-control" [(ngModel)]="form.end_time">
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
export class SchedulesComponent implements OnInit {
  schedules: Schedule[] = [];
  events: Event[] = [];
  loading = true; showModal = false; editing = false; saving = false;
  form: Partial<Schedule> = {}; editId: number | null = null;

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit() { this.load(); this.api.getEvents().subscribe(e => this.events = e); }

  load() {
    this.loading = true;
    this.api.getSchedules().subscribe({ next: d => { this.schedules = d; this.loading = false; }, error: () => this.loading = false });
  }

  openModal(s?: Schedule) {
    this.editing = !!s; this.editId = s?.schedule_id ?? null;
    this.form = s ? { ...s } : {}; this.showModal = true;
  }
  closeModal() { this.showModal = false; this.form = {}; this.editId = null; }
  closeOnBackdrop(e: MouseEvent) { if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.closeModal(); }

  save() {
    if (!this.form.activity_name || !this.form.event_id) { this.toast.show('Activity name and event are required', 'error'); return; }
    this.saving = true;
    const obs = this.editing && this.editId ? this.api.updateSchedule(this.editId, this.form) : this.api.createSchedule(this.form);
    obs.subscribe({
      next: () => { this.toast.show(this.editing ? 'Schedule updated!' : 'Schedule created!', 'success'); this.closeModal(); this.load(); this.saving = false; },
      error: (err) => { this.toast.show(err.error?.error || 'Failed to save', 'error'); this.saving = false; }
    });
  }

  confirmDelete(s: Schedule) {
    if (confirm(`Delete "${s.activity_name}"?`)) {
      this.api.deleteSchedule(s.schedule_id!).subscribe({
        next: () => { this.toast.show('Deleted', 'success'); this.load(); },
        error: (err) => this.toast.show(err.error?.error || 'Delete failed', 'error')
      });
    }
  }
}
