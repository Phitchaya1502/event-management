const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Route files
const eventsRouter     = require('./routes/events');
const schedulesRouter  = require('./routes/schedules');
const ticketsRouter    = require('./routes/tickets');
const attendeesRouter  = require('./routes/attendees');
const venuesRouter     = require('./routes/venues');
const organizersRouter = require('./routes/organizers');
const sponsorsRouter   = require('./routes/sponsors');
const feedbackRouter   = require('./routes/feedback');
const dashboardRouter  = require('./routes/dashboard');

// ✅ WITH /api prefix (Angular frontend ใช้)
app.use('/api/events',     eventsRouter);
app.use('/api/schedules',  schedulesRouter);
app.use('/api/tickets',    ticketsRouter);
app.use('/api/attendees',  attendeesRouter);
app.use('/api/venues',     venuesRouter);
app.use('/api/organizers', organizersRouter);
app.use('/api/sponsors',   sponsorsRouter);
app.use('/api/feedback',   feedbackRouter);
app.use('/api/dashboard',  dashboardRouter);

// ✅ WITHOUT /api prefix (เปิดใน browser ตรง ๆ ได้)
app.use('/events',     eventsRouter);
app.use('/schedules',  schedulesRouter);
app.use('/tickets',    ticketsRouter);
app.use('/attendees',  attendeesRouter);
app.use('/venues',     venuesRouter);
app.use('/organizers', organizersRouter);
app.use('/sponsors',   sponsorsRouter);
app.use('/feedback',   feedbackRouter);
app.use('/dashboard',  dashboardRouter);

// Root
app.get('/', (req, res) => {
  res.json({ message: 'API is running', test: 'http://localhost:3000/events' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));