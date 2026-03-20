export interface Event {
  event_id?: number;
  event_name: string;
  description?: string;
  event_date: string;
  organizer_id?: number;
  organizer_name?: string;
  company_name?: string;
}

export interface Schedule {
  schedule_id?: number;
  activity_name: string;
  start_time: string;
  end_time: string;
  event_id: number;
  event_name?: string;
}

export interface Ticket {
  ticket_id?: number;
  ticket_type: string;
  price: number;
  quantity: number;
  event_id: number;
  event_name?: string;
}

export interface Attendee {
  attendee_id?: number;
  full_name: string;
  email: string;
  phone?: string;
  ticket_id?: number;
  ticket_type?: string;
  event_name?: string;
}

export interface Venue {
  venue_id?: number;
  venue_name: string;
  address?: string;
  city?: string;
  capacity?: number;
}

export interface Organizer {
  organizer_id?: number;
  organizer_name: string;
  email: string;
  phone?: string;
  company_name?: string;
}

export interface Sponsor {
  sponsor_id?: number;
  sponsor_name: string;
  sponsor_level: string;
  event_id: number;
  event_name?: string;
}

export interface Feedback {
  feedback_id?: number;
  rating: number;
  comment?: string;
  attendee_id: number;
  full_name?: string;
  email?: string;
  feedback_date?: string;
}

export interface DashboardStats {
  totalEvents: number;
  totalTickets: number;
  totalAttendees: number;
  totalRevenue: number;
  ticketsByType: { ticket_type: string; count: number }[];
  topEvents: { event_name: string; attendee_count: number }[];
}

export interface Toast {
  id: number;
  type: 'success' | 'error' | 'info';
  message: string;
}
