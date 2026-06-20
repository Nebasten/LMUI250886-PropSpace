# PropSpace — Property Listing App

A full-stack property listing platform built with React (Vite + Tailwind CSS)
on the frontend and Node.js/Express/MongoDB on the backend.

Users can register, log in, browse properties, filter by city/price/type,
list their own properties, manage their listings, message property owners,
favorite properties, book viewings, and manage a wallet — all backed by a
real MongoDB database (no mock or simulated data anywhere in the app).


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
mmm
## Notes

- Every page handles loading, error, and empty states explicitly.
- Frontend routes are guarded with a `ProtectedRoute` wrapper that redirects
  unauthenticated users to `/login`.
- The backend never trusts the client: ownership checks (e.g. "can this user
  edit this property?") happen server-side on every protected mutation.
