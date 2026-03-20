import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { DashboardStats } from '../../models';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="loading" class="loading-spinner">
      <div class="spinner"></div> Loading dashboard...
    </div>

    <ng-container *ngIf="!loading && stats">
      <!-- Stat Cards -->
      <div class="row g-4 mb-4">
        <div class="col-sm-6 col-xl-3">
          <div class="stat-card">
            <div class="stat-icon" style="background:#ede9fe;">
              <i class="bi bi-calendar3" style="color:#7c3aed;"></i>
            </div>
            <div class="stat-value">{{ stats.totalEvents }}</div>
            <div class="stat-label">Total Events</div>
          </div>
        </div>
        <div class="col-sm-6 col-xl-3">
          <div class="stat-card">
            <div class="stat-icon" style="background:#dbeafe;">
              <i class="bi bi-ticket-perforated" style="color:#3b82f6;"></i>
            </div>
            <div class="stat-value">{{ stats.totalTickets }}</div>
            <div class="stat-label">Tickets Issued</div>
          </div>
        </div>
        <div class="col-sm-6 col-xl-3">
          <div class="stat-card">
            <div class="stat-icon" style="background:#dcfce7;">
              <i class="bi bi-people" style="color:#22c55e;"></i>
            </div>
            <div class="stat-value">{{ stats.totalAttendees }}</div>
            <div class="stat-label">Total Attendees</div>
          </div>
        </div>
        <div class="col-sm-6 col-xl-3">
          <div class="stat-card">
            <div class="stat-icon" style="background:#fef3c7;">
              <i class="bi bi-currency-dollar" style="color:#f59e0b;"></i>
            </div>
            <div class="stat-value">฿{{ stats.totalRevenue | number:'1.0-0' }}</div>
            <div class="stat-label">Total Revenue</div>
          </div>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="row g-4 mb-4">
        <div class="col-lg-6">
          <div class="chart-card">
            <h6>Tickets by Type</h6>
            <canvas #ticketChart height="200"></canvas>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="chart-card">
            <h6>Top Events by Attendees</h6>
            <canvas #eventChart height="200"></canvas>
          </div>
        </div>
      </div>

      <!-- Top Events Table -->
      <div class="table-card">
        <div class="table-card-header">
          <h5>Top Events Summary</h5>
        </div>
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Event Name</th>
                <th>Attendees</th>
                <th>Performance</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let ev of stats.topEvents; let i = index">
                <td><span class="badge-level" [class]="getBadgeClass(i)">{{ i + 1 }}</span></td>
                <td><strong>{{ ev.event_name }}</strong></td>
                <td>{{ ev.attendee_count }}</td>
                <td>
                  <div style="background:#f1f5f9;border-radius:20px;height:8px;width:160px;">
                    <div style="background:linear-gradient(90deg,#7c3aed,#a78bfa);border-radius:20px;height:8px;"
                         [style.width]="getBarWidth(ev.attendee_count) + '%'"></div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </ng-container>
  `
})
export class DashboardComponent implements OnInit, AfterViewInit {
  @ViewChild('ticketChart') ticketChartRef!: ElementRef;
  @ViewChild('eventChart') eventChartRef!: ElementRef;

  stats: DashboardStats | null = null;
  loading = true;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getDashboardStats().subscribe({
      next: (s) => { this.stats = s; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  ngAfterViewInit() {
    // Charts rendered after data loads via timing trick
    const interval = setInterval(() => {
      if (this.stats && this.ticketChartRef) {
        this.buildCharts();
        clearInterval(interval);
      }
    }, 200);
  }

  buildCharts() {
    if (!this.stats) return;

    new Chart(this.ticketChartRef.nativeElement, {
      type: 'doughnut',
      data: {
        labels: this.stats.ticketsByType.map(t => t.ticket_type),
        datasets: [{
          data: this.stats.ticketsByType.map(t => Number(t.count)),
          backgroundColor: ['#7c3aed','#3b82f6','#22c55e','#f59e0b','#ef4444'],
          borderWidth: 0,
        }]
      },
      options: { plugins: { legend: { position: 'bottom' } }, cutout: '65%' }
    });

    new Chart(this.eventChartRef.nativeElement, {
      type: 'bar',
      data: {
        labels: this.stats.topEvents.map(e => e.event_name.substring(0, 15)),
        datasets: [{
          label: 'Attendees',
          data: this.stats.topEvents.map(e => Number(e.attendee_count)),
          backgroundColor: 'rgba(124,58,237,0.8)',
          borderRadius: 8,
          borderSkipped: false,
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } }
      }
    });
  }

  getBarWidth(count: number): number {
    if (!this.stats?.topEvents.length) return 0;
    const max = Math.max(...this.stats.topEvents.map(e => Number(e.attendee_count)));
    return max ? (Number(count) / max) * 100 : 0;
  }

  getBadgeClass(i: number): string {
    return ['gold', 'silver', 'bronze', 'general', 'student'][i] || 'general';
  }
}
