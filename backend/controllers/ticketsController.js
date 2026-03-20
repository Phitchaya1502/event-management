const pool = require('../config/db');

const getAll = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT t.*, e.event_name FROM public.tickets t
      LEFT JOIN public.events e ON t.event_id = e.event_id
      ORDER BY t.ticket_id DESC
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const create = async (req, res) => {
  const { ticket_type, price, quantity, event_id } = req.body;
  if (!ticket_type || !event_id) return res.status(400).json({ error: 'ticket_type and event_id are required' });
  try {
    const result = await pool.query(
      `INSERT INTO public.tickets (ticket_type,price,quantity,event_id) VALUES ($1,$2,$3,$4) RETURNING *`,
      [ticket_type, price, quantity, event_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const update = async (req, res) => {
  const { ticket_type, price, quantity, event_id } = req.body;
  try {
    const result = await pool.query(
      `UPDATE public.tickets SET ticket_type=$1,price=$2,quantity=$3,event_id=$4 WHERE ticket_id=$5 RETURNING *`,
      [ticket_type, price, quantity, event_id, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Ticket not found' });
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM public.tickets WHERE ticket_id=$1', [req.params.id]);
    res.json({ message: 'Ticket deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getAll, create, update, remove };
