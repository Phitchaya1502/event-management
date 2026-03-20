const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.*, e.event_name FROM public.sponsors s
      LEFT JOIN public.events e ON s.event_id = e.event_id
      ORDER BY s.sponsor_id DESC
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { sponsor_name, sponsor_level, event_id } = req.body;
  if (!sponsor_name || !event_id) return res.status(400).json({ error: 'sponsor_name and event_id are required' });
  try {
    const result = await pool.query(
      `INSERT INTO public.sponsors (sponsor_name,sponsor_level,event_id) VALUES ($1,$2,$3) RETURNING *`,
      [sponsor_name, sponsor_level, event_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { sponsor_name, sponsor_level, event_id } = req.body;
  try {
    const result = await pool.query(
      `UPDATE public.sponsors SET sponsor_name=$1,sponsor_level=$2,event_id=$3 WHERE sponsor_id=$4 RETURNING *`,
      [sponsor_name, sponsor_level, event_id, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Sponsor not found' });
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM public.sponsors WHERE sponsor_id=$1', [req.params.id]);
    res.json({ message: 'Sponsor deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, create, update, remove };
