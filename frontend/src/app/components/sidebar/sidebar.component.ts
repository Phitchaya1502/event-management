import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="sidebar">
      <div class="sidebar-brand">
        <div class="brand-text"><i class="bi bi-calendar-event me-2"></i>Event<span>Mgr</span></div>
        <div class="brand-subtitle">Management System</div>
      </div>

      <div class="sidebar-nav">
        <div class="nav-section-title">Overview</div>
        <a class="sidebar-nav-item" routerLink="/dashboard" routerLinkActive="active">
          <i class="bi bi-grid-1x2"></i> Dashboard
        </a>

        <div class="nav-section-title">Events</div>
        <a class="sidebar-nav-item" routerLink="/events" routerLinkActive="active">
          <i class="bi bi-calendar3"></i> Events
        </a>
        <a class="sidebar-nav-item" routerLink="/schedules" routerLinkActive="active">
          <i class="bi bi-clock"></i> Schedules
        </a>

        <div class="nav-section-title">Tickets</div>
        <a class="sidebar-nav-item" routerLink="/tickets" routerLinkActive="active">
          <i class="bi bi-ticket-perforated"></i> Tickets
        </a>
        <a class="sidebar-nav-item" routerLink="/attendees" routerLinkActive="active">
          <i class="bi bi-people"></i> Attendees
        </a>

        <div class="nav-section-title">Resources</div>
        <a class="sidebar-nav-item" routerLink="/venues" routerLinkActive="active">
          <i class="bi bi-geo-alt"></i> Venues
        </a>
        <a class="sidebar-nav-item" routerLink="/organizers" routerLinkActive="active">
          <i class="bi bi-person-badge"></i> Organizers
        </a>

        <div class="nav-section-title">Other</div>
        <a class="sidebar-nav-item" routerLink="/sponsors" routerLinkActive="active">
          <i class="bi bi-star"></i> Sponsors
        </a>
        <a class="sidebar-nav-item" routerLink="/feedback" routerLinkActive="active">
          <i class="bi bi-chat-square-text"></i> Feedback
        </a>
      </div>
    </nav>
  `
})
export class SidebarComponent {}
