import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EventsComponent } from './pages/events/events.component';
import { SchedulesComponent } from './pages/schedules/schedules.component';
import { TicketsComponent } from './pages/tickets/tickets.component';
import { AttendeesComponent } from './pages/attendees/attendees.component';
import { VenuesComponent } from './pages/venues/venues.component';
import { OrganizersComponent } from './pages/organizers/organizers.component';
import { SponsorsComponent } from './pages/sponsors/sponsors.component';
import { FeedbackComponent } from './pages/feedback/feedback.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'events', component: EventsComponent },
  { path: 'schedules', component: SchedulesComponent },
  { path: 'tickets', component: TicketsComponent },
  { path: 'attendees', component: AttendeesComponent },
  { path: 'venues', component: VenuesComponent },
  { path: 'organizers', component: OrganizersComponent },
  { path: 'sponsors', component: SponsorsComponent },
  { path: 'feedback', component: FeedbackComponent },
];
