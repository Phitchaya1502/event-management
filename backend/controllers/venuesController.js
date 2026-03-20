const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM public.venues ORDER BY venue_id DESC');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { venue_name, address, city, capacity } = req.body;
  if (!venue_name) return res.status(400).json({ error: 'venue_name is required' });
  try {
    const result = await pool.query(
      `INSERT INTO public.venues (venue_name,address,city,capacity) VALUES ($1,$2,$3,$4) RETURNING *`,
      [venue_name, address, city, capacity]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { venue_name, address, city, capacity } = req.body;
  try {
    const result = await pool.query(
      `UPDATE public.venues SET venue_name=$1,address=$2,city=$3,capacity=$4 WHERE venue_id=$5 RETURNING *`,
      [venue_name, address, city, capacity, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Venue not found' });
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM public.venues WHERE venue_id=$1', [req.params.id]);
    res.json({ message: 'Venue deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, create, update, remove };
