import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastService } from '../../services/toast.service';
import { Sponsor, Event } from '../../models';

@Component({
  selector: 'app-sponsors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="table-card">
      <div class="table-card-header">
        <h5><i class="bi bi-star me-2"></i>Sponsors</h5>
        <button class="btn-primary-custom" (click)="openModal()"><i class="bi bi-plus-lg"></i> Add Sponsor</button>
      </div>
      <div *ngIf="loading" class="loading-spinner"><div class="spinner"></div> Loading...</div>
      <div *ngIf="!loading && sponsors.length===0" class="empty-state"><i class="bi bi-star"></i><p>No sponsors found.</p></div>
      <div *ngIf="!loading && sponsors.length>0" class="table-responsive">
        <table class="table">
          <thead><tr><th>#</th><th>Sponsor Name</th><th>Level</th><th>Event</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let s of sponsors">
              <td>{{ s.sponsor_id }}</td>
              <td>
                <div style="display:flex;align-items:center;gap:8px;">
                  <i class="bi bi-star-fill" [style.color]="getLevelColor(s.sponsor_level)"></i>
                  <strong>{{ s.sponsor_name }}</strong>
                </div>
              </td>
              <td><span class="badge-level" [class]="s.sponsor_level.toLowerCase()">{{ s.sponsor_level }}</span></td>
              <td>{{ s.event_name || '—' }}</td>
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
          <h4>{{ editing ? 'Edit Sponsor' : 'Add Sponsor' }}</h4>
          <button class="close-btn" (click)="closeModal()"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="modal-body-custom">
          <div class="mb-3">
            <label class="form-label">Sponsor Name *</label>
            <input class="form-control" [(ngModel)]="form.sponsor_name" placeholder="Sponsor name">
          </div>
          <div class="mb-3">
            <label class="form-label">Sponsor Level *</label>
            <select class="form-select" [(ngModel)]="form.sponsor_level">
              <option value="">— Select Level —</option>
              <option value="Platinum">Platinum</option>
              <option value="Gold">Gold</option>
              <option value="Silver">Silver</option>
              <option value="Bronze">Bronze</option>
            </select>
          </div>
          <div class="mb-4">
            <label class="form-label">Event *</label>
            <select class="form-select" [(ngModel)]="form.event_id">
              <option [ngValue]="null">— Select Event —</option>
              <option *ngFor="let e of events" [ngValue]="e.event_id">{{ e.event_name }}</option>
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
export class SponsorsComponent implements OnInit {
  sponsors: Sponsor[] = [];
  events: Event[] = [];
  loading = true; showModal = false; editing = false; saving = false;
  form: Partial<Sponsor> = {}; editId: number | null = null;

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit() { this.load(); this.api.getEvents().subscribe(e => this.events = e); }

  load() {
    this.loading = true;
    this.api.getSponsors().subscribe({ next: d => { this.sponsors = d; this.loading = false; }, error: () => this.loading = false });
  }

  openModal(s?: Sponsor) {
    this.editing = !!s; this.editId = s?.sponsor_id ?? null;
    this.form = s ? { ...s } : {}; this.showModal = true;
  }
  closeModal() { this.showModal = false; this.form = {}; this.editId = null; }
  closeOnBackdrop(e: MouseEvent) { if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.closeModal(); }

  save() {
    if (!this.form.sponsor_name || !this.form.event_id || !this.form.sponsor_level) {
      this.toast.show('All fields are required', 'error'); return;
    }
    this.saving = true;
    const obs = this.editing && this.editId ? this.api.updateSponsor(this.editId, this.form) : this.api.createSponsor(this.form);
    obs.subscribe({
      next: () => { this.toast.show(this.editing ? 'Sponsor updated!' : 'Sponsor added!', 'success'); this.closeModal(); this.load(); this.saving = false; },
      error: (err) => { this.toast.show(err.error?.error || 'Failed to save', 'error'); this.saving = false; }
    });
  }

  confirmDelete(s: Sponsor) {
    if (confirm(`Delete "${s.sponsor_name}"?`)) {
      this.api.deleteSponsor(s.sponsor_id!).subscribe({
        next: () => { this.toast.show('Sponsor deleted', 'success'); this.load(); },
        error: (err) => this.toast.show(err.error?.error || 'Delete failed', 'error')
      });
    }
  }

  getLevelColor(level: string): string {
    const map: Record<string, string> = { Gold: '#d97706', Platinum: '#7c3aed', Silver: '#64748b', Bronze: '#92400e' };
    return map[level] || '#9ca3af';
  }
}
