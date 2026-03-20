# 🎪 Event Management System

A full-stack web application built with **Angular 17 + Node.js/Express + PostgreSQL**.

---

## 📁 Project Structure

```
event-management/
├── backend/                  # Node.js + Express API
│   ├── config/
│   │   └── db.js             # PostgreSQL connection pool
│   ├── controllers/          # Business logic
│   │   ├── eventsController.js
│   │   ├── schedulesController.js
│   │   ├── ticketsController.js
│   │   ├── attendeesController.js
│   │   ├── venuesController.js
│   │   ├── organizersController.js
│   │   ├── sponsorsController.js
│   │   ├── feedbackController.js
│   │   └── dashboardController.js
│   ├── routes/               # Express routers
│   │   ├── events.js
│   │   ├── schedules.js
│   │   ├── tickets.js
│   │   ├── attendees.js
│   │   ├── venues.js
│   │   ├── organizers.js
│   │   ├── sponsors.js
│   │   ├── feedback.js
│   │   └── dashboard.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/                 # Angular 17 (standalone)
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   ├── navbar/
    │   │   │   ├── sidebar/
    │   │   │   └── toast/
    │   │   ├── models/
    │   │   │   └── index.ts   # All TypeScript interfaces
    │   │   ├── pages/
    │   │   │   ├── dashboard/
    │   │   │   ├── events/
    │   │   │   ├── schedules/
    │   │   │   ├── tickets/
    │   │   │   ├── attendees/
    │   │   │   ├── venues/
    │   │   │   ├── organizers/
    │   │   │   ├── sponsors/
    │   │   │   └── feedback/
    │   │   ├── services/
    │   │   │   ├── api.service.ts
    │   │   │   └── toast.service.ts
    │   │   ├── app.component.ts
    │   │   ├── app.config.ts
    │   │   └── app.routes.ts
    │   ├── styles.scss
    │   ├── index.html
    │   └── main.ts
    ├── angular.json
    ├── proxy.conf.json        # Proxies /api → localhost:3000
    ├── tsconfig.json
    └── package.json
```

---

## ⚙️ Prerequisites

- **Node.js** v18+
- **npm** v9+
- **PostgreSQL** v14+
- **Angular CLI** v17: `npm install -g @angular/cli`

---

## 🗄️ Step 1 — Set Up the Database

1. Open **pgAdmin** or `psql`.
2. Create a database:
   ```sql
   CREATE DATABASE event_management;
   ```
3. Import the provided SQL dump:
   ```bash
   psql -U postgres -d event_management -f EventData.sql
   ```
   This creates all tables (events, schedules, tickets, attendees, venues, organizers, sponsors, feedback, event_venue) and seeds 20 rows per table.

---

## 🔧 Step 2 — Configure the Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
DB_NAME=event_management
PORT=3000
```

Install dependencies and start:
```bash
npm install
npm run dev       # development (nodemon)
# or
npm start         # production
```

The API will be available at: **http://localhost:3000/api/**

Test it:
```bash
curl http://localhost:3000/api/dashboard/stats
curl http://localhost:3000/api/events
```

---

## 🌐 Step 3 — Run the Frontend

```bash
cd frontend
npm install
npm start
```

The app opens at: **http://localhost:4200**

The `proxy.conf.json` automatically forwards `/api/*` calls to `http://localhost:3000`, so no CORS issues during development.

---

## 🔗 API Endpoints Reference

| Resource     | GET (all)          | GET (by id)        | POST               | PUT /:id           | DELETE /:id        |
|--------------|--------------------|--------------------|--------------------|--------------------|---------------------|
| Events       | /api/events        | /api/events/:id    | /api/events        | /api/events/:id    | /api/events/:id     |
| Schedules    | /api/schedules     | —                  | /api/schedules     | /api/schedules/:id | /api/schedules/:id  |
| Tickets      | /api/tickets       | —                  | /api/tickets       | /api/tickets/:id   | /api/tickets/:id    |
| Attendees    | /api/attendees     | —                  | /api/attendees     | /api/attendees/:id | /api/attendees/:id  |
| Venues       | /api/venues        | —                  | /api/venues        | /api/venues/:id    | /api/venues/:id     |
| Organizers   | /api/organizers    | —                  | /api/organizers    | /api/organizers/:id| /api/organizers/:id |
| Sponsors     | /api/sponsors      | —                  | /api/sponsors      | /api/sponsors/:id  | /api/sponsors/:id   |
| Feedback     | /api/feedback      | —                  | /api/feedback      | /api/feedback/:id  | /api/feedback/:id   |
| Dashboard    | /api/dashboard/stats| —                 | —                  | —                  | —                   |

---

## 🎨 UI Features

- **Dashboard** — 4 stat cards + Doughnut chart (tickets by type) + Bar chart (top events) + summary table
- **Events** — Full CRUD with organizer linkage
- **Schedules** — Full CRUD with event linkage, time pickers
- **Tickets** — Full CRUD with type badges and pricing
- **Attendees** — Full CRUD with avatar initials, ticket & event linkage
- **Venues** — Full CRUD with capacity display
- **Organizers** — Full CRUD with company info
- **Sponsors** — Full CRUD with level badges (Platinum/Gold/Silver/Bronze)
- **Feedback** — Full CRUD with interactive star rating picker

All pages feature:
- Loading spinners
- Empty-state messages
- Modal forms for Add/Edit
- Backdrop-click to close modals
- Toast notifications (success/error)
- Responsive layout (sidebar collapses on mobile)

---

## 🏗️ Production Build

```bash
# Backend — use pm2 or similar
cd backend && npm start

# Frontend — build for production
cd frontend
ng build --configuration production
# Serve dist/ with nginx or any static host
```

---

## 🛠️ Tech Stack

| Layer      | Technology                         |
|------------|-------------------------------------|
| Frontend   | Angular 17 (Standalone), SCSS      |
| UI Library | Bootstrap 5, Bootstrap Icons        |
| Charts     | Chart.js 4                          |
| Font       | Poppins (Google Fonts)              |
| Backend    | Node.js, Express 4                  |
| Database   | PostgreSQL 14+, pg (node-postgres)  |
| Dev tools  | nodemon, Angular CLI                |
