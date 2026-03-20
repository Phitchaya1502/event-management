import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastService } from '../../services/toast.service';
import { Organizer } from '../../models';

@Component({
  selector: 'app-organizers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="table-card">
      <div class="table-card-header">
        <h5><i class="bi bi-person-badge me-2"></i>Organizers</h5>
        <button class="btn-primary-custom" (click)="openModal()"><i class="bi bi-plus-lg"></i> Add Organizer</button>
      </div>
      <div *ngIf="loading" class="loading-spinner"><div class="spinner"></div> Loading...</div>
      <div *ngIf="!loading && organizers.length===0" class="empty-state"><i class="bi bi-person-badge"></i><p>No organizers found.</p></div>
      <div *ngIf="!loading && organizers.length>0" class="table-responsive">
        <table class="table">
          <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Company</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let o of organizers">
              <td>{{ o.organizer_id }}</td>
              <td>
                <div style="display:flex;align-items:center;gap:8px;">
                  <div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#60a5fa);display:flex;align-items:center;justify-content:center;color:#fff;font-size:0.75rem;font-weight:700;">
                    {{ o.organizer_name.charAt(0).toUpperCase() }}
                  </div>
                  <strong>{{ o.organizer_name }}</strong>
                </div>
              </td>
              <td>{{ o.email }}</td>
              <td>{{ o.phone || '—' }}</td>
              <td>{{ o.company_name || '—' }}</td>
              <td>
                <button class="btn-icon edit me-1" (click)="openModal(o)"><i class="bi bi-pencil"></i></button>
                <button class="btn-icon delete" (click)="confirmDelete(o)"><i class="bi bi-trash"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="modal-overlay" *ngIf="showModal" (click)="closeOnBackdrop($event)">
      <div class="modal-box">
        <div class="modal-header-custom">
          <h4>{{ editing ? 'Edit Organizer' : 'Add Organizer' }}</h4>
          <button class="close-btn" (click)="closeModal()"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="modal-body-custom">
          <div class="mb-3">
            <label class="form-label">Organizer Name *</label>
            <input class="form-control" [(ngModel)]="form.organizer_name" placeholder="Full name">
          </div>
          <div class="mb-3">
            <label class="form-label">Email *</label>
            <input type="email" class="form-control" [(ngModel)]="form.email" placeholder="email@company.com">
          </div>
          <div class="row mb-3">
            <div class="col">
              <label class="form-label">Phone</label>
              <input class="form-control" [(ngModel)]="form.phone" placeholder="Phone">
            </div>
            <div class="col">
              <label class="form-label">Company Name</label>
              <input class="form-control" [(ngModel)]="form.company_name" placeholder="Company">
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
export class OrganizersComponent implements OnInit {
  organizers: Organizer[] = [];
  loading = true; showModal = false; editing = false; saving = false;
  form: Partial<Organizer> = {}; editId: number | null = null;

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.api.getOrganizers().subscribe({ next: d => { this.organizers = d; this.loading = false; }, error: () => this.loading = false });
  }

  openModal(o?: Organizer) {
    this.editing = !!o; this.editId = o?.organizer_id ?? null;
    this.form = o ? { ...o } : {}; this.showModal = true;
  }
  closeModal() { this.showModal = false; this.form = {}; this.editId = null; }
  closeOnBackdrop(e: MouseEvent) { if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.closeModal(); }

  save() {
    if (!this.form.organizer_name || !this.form.email) { this.toast.show('Name and email are required', 'error'); return; }
    this.saving = true;
    const obs = this.editing && this.editId ? this.api.updateOrganizer(this.editId, this.form) : this.api.createOrganizer(this.form);
    obs.subscribe({
      next: () => { this.toast.show(this.editing ? 'Organizer updated!' : 'Organizer created!', 'success'); this.closeModal(); this.load(); this.saving = false; },
      error: (err) => { this.toast.show(err.error?.error || 'Failed to save', 'error'); this.saving = false; }
    });
  }

  confirmDelete(o: Organizer) {
    if (confirm(`Delete "${o.organizer_name}"?`)) {
      this.api.deleteOrganizer(o.organizer_id!).subscribe({
        next: () => { this.toast.show('Organizer deleted', 'success'); this.load(); },
        error: (err) => this.toast.show(err.error?.error || 'Delete failed', 'error')
      });
    }
  }
}
