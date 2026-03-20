import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Event, Schedule, Ticket, Attendee, Venue, Organizer, Sponsor, Feedback, DashboardStats
} from '../models';

const BASE = '/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  // Dashboard
  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${BASE}/dashboard/stats`);
  }

  // Events
  getEvents(): Observable<Event[]> { return this.http.get<Event[]>(`${BASE}/events`); }
  getEvent(id: number): Observable<Event> { return this.http.get<Event>(`${BASE}/events/${id}`); }
  createEvent(data: Partial<Event>): Observable<Event> { return this.http.post<Event>(`${BASE}/events`, data); }
  updateEvent(id: number, data: Partial<Event>): Observable<Event> { return this.http.put<Event>(`${BASE}/events/${id}`, data); }
  deleteEvent(id: number): Observable<any> { return this.http.delete(`${BASE}/events/${id}`); }

  // Schedules
  getSchedules(): Observable<Schedule[]> { return this.http.get<Schedule[]>(`${BASE}/schedules`); }
  createSchedule(data: Partial<Schedule>): Observable<Schedule> { return this.http.post<Schedule>(`${BASE}/schedules`, data); }
  updateSchedule(id: number, data: Partial<Schedule>): Observable<Schedule> { return this.http.put<Schedule>(`${BASE}/schedules/${id}`, data); }
  deleteSchedule(id: number): Observable<any> { return this.http.delete(`${BASE}/schedules/${id}`); }

  // Tickets
  getTickets(): Observable<Ticket[]> { return this.http.get<Ticket[]>(`${BASE}/tickets`); }
  createTicket(data: Partial<Ticket>): Observable<Ticket> { return this.http.post<Ticket>(`${BASE}/tickets`, data); }
  updateTicket(id: number, data: Partial<Ticket>): Observable<Ticket> { return this.http.put<Ticket>(`${BASE}/tickets/${id}`, data); }
  deleteTicket(id: number): Observable<any> { return this.http.delete(`${BASE}/tickets/${id}`); }

  // Attendees
  getAttendees(): Observable<Attendee[]> { return this.http.get<Attendee[]>(`${BASE}/attendees`); }
  createAttendee(data: Partial<Attendee>): Observable<Attendee> { return this.http.post<Attendee>(`${BASE}/attendees`, data); }
  updateAttendee(id: number, data: Partial<Attendee>): Observable<Attendee> { return this.http.put<Attendee>(`${BASE}/attendees/${id}`, data); }
  deleteAttendee(id: number): Observable<any> { return this.http.delete(`${BASE}/attendees/${id}`); }

  // Venues
  getVenues(): Observable<Venue[]> { return this.http.get<Venue[]>(`${BASE}/venues`); }
  createVenue(data: Partial<Venue>): Observable<Venue> { return this.http.post<Venue>(`${BASE}/venues`, data); }
  updateVenue(id: number, data: Partial<Venue>): Observable<Venue> { return this.http.put<Venue>(`${BASE}/venues/${id}`, data); }
  deleteVenue(id: number): Observable<any> { return this.http.delete(`${BASE}/venues/${id}`); }

  // Organizers
  getOrganizers(): Observable<Organizer[]> { return this.http.get<Organizer[]>(`${BASE}/organizers`); }
  createOrganizer(data: Partial<Organizer>): Observable<Organizer> { return this.http.post<Organizer>(`${BASE}/organizers`, data); }
  updateOrganizer(id: number, data: Partial<Organizer>): Observable<Organizer> { return this.http.put<Organizer>(`${BASE}/organizers/${id}`, data); }
  deleteOrganizer(id: number): Observable<any> { return this.http.delete(`${BASE}/organizers/${id}`); }

  // Sponsors
  getSponsors(): Observable<Sponsor[]> { return this.http.get<Sponsor[]>(`${BASE}/sponsors`); }
  createSponsor(data: Partial<Sponsor>): Observable<Sponsor> { return this.http.post<Sponsor>(`${BASE}/sponsors`, data); }
  updateSponsor(id: number, data: Partial<Sponsor>): Observable<Sponsor> { return this.http.put<Sponsor>(`${BASE}/sponsors/${id}`, data); }
  deleteSponsor(id: number): Observable<any> { return this.http.delete(`${BASE}/sponsors/${id}`); }

  // Feedback
  getFeedback(): Observable<Feedback[]> { return this.http.get<Feedback[]>(`${BASE}/feedback`); }
  createFeedback(data: Partial<Feedback>): Observable<Feedback> { return this.http.post<Feedback>(`${BASE}/feedback`, data); }
  updateFeedback(id: number, data: Partial<Feedback>): Observable<Feedback> { return this.http.put<Feedback>(`${BASE}/feedback/${id}`, data); }
  deleteFeedback(id: number): Observable<any> { return this.http.delete(`${BASE}/feedback/${id}`); }
}
