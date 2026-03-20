const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT f.*, a.full_name, a.email FROM public.feedback f
      LEFT JOIN public.attendees a ON f.attendee_id = a.attendee_id
      ORDER BY f.feedback_id DESC
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { rating, comment, attendee_id } = req.body;
  if (!rating || !attendee_id) return res.status(400).json({ error: 'rating and attendee_id are required' });
  try {
    const result = await pool.query(
      `INSERT INTO public.feedback (rating,comment,attendee_id) VALUES ($1,$2,$3) RETURNING *`,
      [rating, comment, attendee_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { rating, comment, attendee_id } = req.body;
  try {
    const result = await pool.query(
      `UPDATE public.feedback SET rating=$1,comment=$2,attendee_id=$3 WHERE feedback_id=$4 RETURNING *`,
      [rating, comment, attendee_id, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Feedback not found' });
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM public.feedback WHERE feedback_id=$1', [req.params.id]);
    res.json({ message: 'Feedback deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, create, update, remove };
