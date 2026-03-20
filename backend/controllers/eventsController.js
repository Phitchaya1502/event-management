const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT e.*, o.organizer_name, o.company_name
      FROM public.events e
      LEFT JOIN public.organizers o ON e.organizer_id = o.organizer_id
      ORDER BY e.event_id DESC
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT e.*, o.organizer_name, o.company_name
      FROM public.events e
      LEFT JOIN public.organizers o ON e.organizer_id = o.organizer_id
      WHERE e.event_id = $1
    `, [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: 'Event not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  const { event_name, description, event_date, organizer_id } = req.body;
  if (!event_name || !event_date) return res.status(400).json({ error: 'event_name and event_date are required' });
  try {
    const result = await pool.query(
      `INSERT INTO public.events (event_name, description, event_date, organizer_id)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [event_name, description, event_date, organizer_id || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const update = async (req, res) => {
  const { event_name, description, event_date, organizer_id } = req.body;
  try {
    const result = await pool.query(
      `UPDATE public.events SET event_name=$1, description=$2, event_date=$3, organizer_id=$4
       WHERE event_id=$5 RETURNING *`,
      [event_name, description, event_date, organizer_id || null, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Event not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM public.events WHERE event_id=$1', [req.params.id]);
    res.json({ message: 'Event deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
