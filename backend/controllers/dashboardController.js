const pool = require('../config/db');

const getStats = async (req, res) => {
  try {
    const [events, tickets, attendees, revenue, ticketsByType, topEvents] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM public.events'),
      pool.query('SELECT COALESCE(SUM(quantity),0) AS total FROM public.tickets'),
      pool.query('SELECT COUNT(*) FROM public.attendees'),
      pool.query('SELECT COALESCE(SUM(t.price * (SELECT COUNT(*) FROM public.attendees a WHERE a.ticket_id = t.ticket_id)),0) AS total FROM public.tickets t'),
      pool.query(`SELECT ticket_type, COUNT(*) as count FROM public.tickets GROUP BY ticket_type`),
      pool.query(`
        SELECT e.event_name, COUNT(a.attendee_id) as attendee_count
        FROM public.events e
        LEFT JOIN public.tickets t ON e.event_id = t.event_id
        LEFT JOIN public.attendees a ON t.ticket_id = a.ticket_id
        GROUP BY e.event_id, e.event_name
        ORDER BY attendee_count DESC
        LIMIT 5
      `),
    ]);

    res.json({
      totalEvents: parseInt(events.rows[0].count),
      totalTickets: parseInt(tickets.rows[0].total),
      totalAttendees: parseInt(attendees.rows[0].count),
      totalRevenue: parseFloat(revenue.rows[0].total),
      ticketsByType: ticketsByType.rows,
      topEvents: topEvents.rows,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getStats };
