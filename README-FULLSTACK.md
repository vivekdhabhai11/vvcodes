# VV.CODES Full-Stack Setup

The existing React + Vite portfolio remains the public frontend. A new Express + MongoDB API and `/admin` control panel have been added.

## Requirements
- Node.js 20.19+ or 22.12+
- MongoDB Atlas cluster (or local MongoDB)

## Install
Run in the project root:

```bash
npm install
```

## Configure the backend
1. Copy `server/.env.example` to `server/.env`.
2. Set `MONGODB_URI` to your MongoDB connection string.
3. Set `JWT_SECRET` to a unique random string of at least 32 characters.
4. Keep `CLIENT_ORIGIN=http://localhost:5173` for local development.

Never commit `server/.env` or share its secrets.

## Create the first admin
From the project root, run:

```bash
npm run create-admin -- admin@example.com "Use-A-Unique-Password-12+"
```

Use your own email and a unique password of at least 12 characters. There is intentionally no public admin registration route.

## Run
Open two terminals in the project root:

Terminal 1:
```bash
npm run server:dev
```

Terminal 2:
```bash
npm run dev
```

Open `http://localhost:5173` for the portfolio and `http://localhost:5173/admin` for the admin login.

## API
- `GET /api/health`
- `GET /api/projects`
- `GET /api/skills`
- `POST /api/contact`
- `/api/auth/*`
- `/api/admin/*` (admin authentication required)

Projects and skills return an empty array until records are created. The public Projects component falls back to its bundled sample projects when the database has no projects. Contact submissions are stored in MongoDB and appear in the admin Messages panel.

## Current implementation notes
- Admin dashboard supports overview, project create/edit/delete and contact message read/unread management.
- Skill records can be listed and managed through the protected API; a full skill editor UI is not yet included.
- Project image URL fields accept externally hosted image URLs. File upload / Cloudinary integration is not included yet.
- Email notifications are not configured; contact messages are saved to MongoDB.
- Database connectivity and authentication require your own MongoDB URI and admin account, so these cannot be verified until configured locally.
