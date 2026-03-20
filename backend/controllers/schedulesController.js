const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.*, e.event_name FROM public.schedules s
      LEFT JOIN public.events e ON s.event_id = e.event_id
      ORDER BY s.schedule_id DESC
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { activity_name, start_time, end_time, event_id } = req.body;
  if (!activity_name || !event_id) return res.status(400).json({ error: 'activity_name and event_id are required' });
  try {
    const result = await pool.query(
      `INSERT INTO public.schedules (activity_name, start_time, end_time, event_id)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [activity_name, start_time, end_time, event_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { activity_name, start_time, end_time, event_id } = req.body;
  try {
    const result = await pool.query(
      `UPDATE public.schedules SET activity_name=$1,start_time=$2,end_time=$3,event_id=$4
       WHERE schedule_id=$5 RETURNING *`,
      [activity_name, start_time, end_time, event_id, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Schedule not found' });
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM public.schedules WHERE schedule_id=$1', [req.params.id]);
    res.json({ message: 'Schedule deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, create, update, remove };
