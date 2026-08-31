# Hotel Booking Management System

A full-stack MERN hotel booking app with admin and user roles, hotel management, booking workflows, JWT auth, and modern responsive UI.

## Project structure

- `client/` – React frontend
- `server/` – Express + MongoDB backend
- `.env.example` – environment template
- `.env` – local environment (not committed)

## Tech stack

- React + Vite
- React Router
- Axios
- Express.js
- MongoDB + Mongoose
- JWT + bcryptjs
- Multer

## Features

- User registration/login/logout
- Admin login and protected admin dashboard
- Hotel listing, filters, search, and detail pages
- Hotel add/edit/delete with image upload
- Booking creation, availability validation, booking history, cancellation
- Admin booking status management and dashboard stats
- Responsive hotel/travel UI

## Setup

### 1) Install dependencies

```bash
cd server && npm install
cd ../client && npm install
```

### 2) Configure MongoDB

Start MongoDB locally on port 27017 or update `MONGO_URI` in `.env`.

### 3) Create `.env`

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Example:

```env
MONGO_URI=mongodb://127.0.0.1:27017/hotel-booking
JWT_SECRET=your_secret_key
PORT=5000
VITE_API_URL=http://localhost:5000/api
```

### 4) Seed admin account

```bash
cd server
npm run seed
```

### 5) Start backend

```bash
cd server
npm run dev
```

### 6) Start frontend

```bash
cd client
npm run dev
```

## URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- API base: http://localhost:5000/api

## Admin login

Set these values in your local `.env` before starting the app:

- `ADMIN_EMAIL` = your admin email
- `ADMIN_PASSWORD` = your admin password

Never commit real credentials to GitHub.

## API examples

```bash
# Register user
POST http://localhost:5000/api/auth/register

# Login user
POST http://localhost:5000/api/auth/login

# Get hotels
GET http://localhost:5000/api/hotels

# Create booking
POST http://localhost:5000/api/bookings
```

## Notes

- Frontend should not store sensitive credentials.
- Image uploads are stored inside `server/uploads/`.
- Keep `.env` local and private.
