# PropSpace — Property Listing App

A full-stack property listing platform built with React (Vite + Tailwind CSS)
on the frontend and Node.js/Express/MongoDB on the backend.

Users can register, log in, browse properties, filter by city/price/type,
list their own properties, manage their listings, message property owners,
favorite properties, book viewings, and manage a wallet — all backed by a
real MongoDB database (no mock or simulated data anywhere in the app).

## Project Structure

```
propspace/
├── backend/          Node.js + Express + MongoDB API
│   ├── config/        Database connection
│   ├── controllers/   Business logic for each resource
│   ├── middleware/     Auth (JWT) + error handling
│   ├── models/         Mongoose schemas
│   ├── routes/         Express route definitions
│   ├── utils/           Shared helpers (notifications)
│   └── server.js        App entry point
│
└── frontend/         React (Vite) + Tailwind CSS
    └── src/
        ├── components/  Reusable UI pieces (PropertyCard, FormInput, etc.)
        ├── context/     Global state (Auth, Favorites)
        ├── hooks/        Custom hooks (useAuth, useFavorites, useToast)
        ├── pages/        One file per screen
        └── services/    Axios calls to the backend API
```

## Quick Start

You need two things running at once: the backend API and the frontend dev
server. Open two terminal windows/tabs.

### 1. Set up MongoDB

See **MONGODB_SETUP.md** for the full step-by-step guide (covers both
MongoDB Atlas — the easiest, free, cloud option — and running MongoDB
locally). You need a working `MONGO_URI` connection string before
continuing.

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
# open .env and paste your MONGO_URI (see MONGODB_SETUP.md)
npm run dev
```

The API will start on `http://localhost:5000`. Visit
`http://localhost:5000` in a browser — you should see
`{"message":"PropSpace API is running"}`.

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# the default VITE_API_URL already points at http://localhost:5000/api
npm run dev
```

The app will start on `http://localhost:5173`. Open it in your browser.

## Core Features

- **Authentication** — register/login with JWT, bcrypt-hashed passwords,
  protected routes on both frontend and backend
- **Profile management** — update name/phone/avatar, change password
  (verifies old password first)
- **Property CRUD** — create, read, update, delete, with owner-only edit/delete
  enforced server-side
- **Public + private feeds** — anyone can browse `/api/properties`; logged
  in users get `/api/properties/my-listings`
- **Filtering** — by city, price range, and property type
- **Favorites** — saved per logged-in user in MongoDB
- **Messaging** — real conversations and messages stored in MongoDB
- **Notifications** — generated automatically by the backend when someone
  messages you, views your property, etc.
- **Wallet & Bookings** — real balance, transaction history, and bookings
  that actually deduct/refund the wallet balance

## Tech Stack

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
**Frontend:** React, Vite, Tailwind CSS v4, React Router, Axios, lucide-react

## API Overview

All endpoints are prefixed with `/api`. See backend/README.md for the full
endpoint list with request/response details.

| Resource | Routes |
|---|---|
| Auth | `POST /auth/register`, `POST /auth/login`, `GET /auth/me` |
| Users | `PUT /users/profile`, `PUT /users/change-password` |
| Properties | `GET/POST /properties`, `GET/PUT/DELETE /properties/:id`, `GET /properties/my-listings` |
| Favorites | `GET /favorites`, `POST/DELETE /favorites/:propertyId` |
| Messages | `GET/POST /messages/conversations`, `GET/POST /messages/conversations/:id` |
| Notifications | `GET /notifications`, `PUT /notifications/:id/read`, `PUT /notifications/read-all` |
| Wallet | `GET /wallet`, `POST /wallet/top-up`, `POST /wallet/withdraw` |
| Bookings | `GET/POST /bookings`, `GET/PUT /bookings/:id` |

## Notes

- Every page handles loading, error, and empty states explicitly.
- Frontend routes are guarded with a `ProtectedRoute` wrapper that redirects
  unauthenticated users to `/login`.
- The backend never trusts the client: ownership checks (e.g. "can this user
  edit this property?") happen server-side on every protected mutation.
