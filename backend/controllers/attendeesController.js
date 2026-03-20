const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.*, t.ticket_type, t.price, e.event_name
      FROM public.attendees a
      LEFT JOIN public.tickets t ON a.ticket_id = t.ticket_id
      LEFT JOIN public.events e ON t.event_id = e.event_id
      ORDER BY a.attendee_id DESC
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { full_name, email, phone, ticket_id } = req.body;
  if (!full_name || !email) return res.status(400).json({ error: 'full_name and email are required' });
  try {
    const result = await pool.query(
      `INSERT INTO public.attendees (full_name,email,phone,ticket_id) VALUES ($1,$2,$3,$4) RETURNING *`,
      [full_name, email, phone, ticket_id || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { full_name, email, phone, ticket_id } = req.body;
  try {
    const result = await pool.query(
      `UPDATE public.attendees SET full_name=$1,email=$2,phone=$3,ticket_id=$4 WHERE attendee_id=$5 RETURNING *`,
      [full_name, email, phone, ticket_id || null, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Attendee not found' });
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM public.attendees WHERE attendee_id=$1', [req.params.id]);
    res.json({ message: 'Attendee deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, create, update, remove };
