import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

const PAGE_TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  events: 'Events',
  schedules: 'Schedules',
  tickets: 'Tickets',
  attendees: 'Attendees',
  venues: 'Venues',
  organizers: 'Organizers',
  sponsors: 'Sponsors',
  feedback: 'Feedback',
};

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="top-navbar">
      <h1 class="page-title">{{ currentTitle }}</h1>
      <div class="nav-actions">
        <span style="font-size:0.78rem;color:#9ca3af;">{{ today }}</span>
        <div class="user-badge">
          <div class="avatar">A</div>
          <span>Admin</span>
        </div>
      </div>
    </header>
  `
})
export class NavbarComponent {
  currentTitle = 'Dashboard';
  today = new Date().toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe((e: any) => {
      const seg = e.urlAfterRedirects.split('/')[1] || 'dashboard';
      this.currentTitle = PAGE_TITLES[seg] || 'Event Management';
    });
  }
}
