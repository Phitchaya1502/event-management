const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM public.organizers ORDER BY organizer_id DESC');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { organizer_name, email, phone, company_name } = req.body;
  if (!organizer_name || !email) return res.status(400).json({ error: 'organizer_name and email are required' });
  try {
    const result = await pool.query(
      `INSERT INTO public.organizers (organizer_name,email,phone,company_name) VALUES ($1,$2,$3,$4) RETURNING *`,
      [organizer_name, email, phone, company_name]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { organizer_name, email, phone, company_name } = req.body;
  try {
    const result = await pool.query(
      `UPDATE public.organizers SET organizer_name=$1,email=$2,phone=$3,company_name=$4 WHERE organizer_id=$5 RETURNING *`,
      [organizer_name, email, phone, company_name, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Organizer not found' });
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM public.organizers WHERE organizer_id=$1', [req.params.id]);
    res.json({ message: 'Organizer deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, create, update, remove };
