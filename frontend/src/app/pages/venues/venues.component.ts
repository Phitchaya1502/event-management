import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastService } from '../../services/toast.service';
import { Venue } from '../../models';

@Component({
  selector: 'app-venues',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="table-card">
      <div class="table-card-header">
        <h5><i class="bi bi-geo-alt me-2"></i>Venues</h5>
        <button class="btn-primary-custom" (click)="openModal()"><i class="bi bi-plus-lg"></i> Add Venue</button>
      </div>
      <div *ngIf="loading" class="loading-spinner"><div class="spinner"></div> Loading...</div>
      <div *ngIf="!loading && venues.length===0" class="empty-state"><i class="bi bi-geo-alt"></i><p>No venues found.</p></div>
      <div *ngIf="!loading && venues.length>0" class="table-responsive">
        <table class="table">
          <thead><tr><th>#</th><th>Venue Name</th><th>Address</th><th>City</th><th>Capacity</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let v of venues">
              <td>{{ v.venue_id }}</td>
              <td><strong>{{ v.venue_name }}</strong></td>
              <td>{{ v.address || '—' }}</td>
              <td>{{ v.city || '—' }}</td>
              <td>
                <span style="display:inline-flex;align-items:center;gap:4px;">
                  <i class="bi bi-people" style="color:#7c3aed;"></i> {{ v.capacity | number }}
                </span>
              </td>
              <td>
                <button class="btn-icon edit me-1" (click)="openModal(v)"><i class="bi bi-pencil"></i></button>
                <button class="btn-icon delete" (click)="confirmDelete(v)"><i class="bi bi-trash"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="modal-overlay" *ngIf="showModal" (click)="closeOnBackdrop($event)">
      <div class="modal-box">
        <div class="modal-header-custom">
          <h4>{{ editing ? 'Edit Venue' : 'Add Venue' }}</h4>
          <button class="close-btn" (click)="closeModal()"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="modal-body-custom">
          <div class="mb-3">
            <label class="form-label">Venue Name *</label>
            <input class="form-control" [(ngModel)]="form.venue_name" placeholder="Venue name">
          </div>
          <div class="mb-3">
            <label class="form-label">Address</label>
            <input class="form-control" [(ngModel)]="form.address" placeholder="Street address">
          </div>
          <div class="row mb-3">
            <div class="col">
              <label class="form-label">City</label>
              <input class="form-control" [(ngModel)]="form.city" placeholder="City">
            </div>
            <div class="col">
              <label class="form-label">Capacity</label>
              <input type="number" class="form-control" [(ngModel)]="form.capacity" min="1" placeholder="500">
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
export class VenuesComponent implements OnInit {
  venues: Venue[] = [];
  loading = true; showModal = false; editing = false; saving = false;
  form: Partial<Venue> = {}; editId: number | null = null;

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.api.getVenues().subscribe({ next: d => { this.venues = d; this.loading = false; }, error: () => this.loading = false });
  }

  openModal(v?: Venue) {
    this.editing = !!v; this.editId = v?.venue_id ?? null;
    this.form = v ? { ...v } : {}; this.showModal = true;
  }
  closeModal() { this.showModal = false; this.form = {}; this.editId = null; }
  closeOnBackdrop(e: MouseEvent) { if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.closeModal(); }

  save() {
    if (!this.form.venue_name) { this.toast.show('Venue name is required', 'error'); return; }
    this.saving = true;
    const obs = this.editing && this.editId ? this.api.updateVenue(this.editId, this.form) : this.api.createVenue(this.form);
    obs.subscribe({
      next: () => { this.toast.show(this.editing ? 'Venue updated!' : 'Venue created!', 'success'); this.closeModal(); this.load(); this.saving = false; },
      error: (err) => { this.toast.show(err.error?.error || 'Failed to save', 'error'); this.saving = false; }
    });
  }

  confirmDelete(v: Venue) {
    if (confirm(`Delete "${v.venue_name}"?`)) {
      this.api.deleteVenue(v.venue_id!).subscribe({
        next: () => { this.toast.show('Venue deleted', 'success'); this.load(); },
        error: (err) => this.toast.show(err.error?.error || 'Delete failed', 'error')
      });
    }
  }
}
