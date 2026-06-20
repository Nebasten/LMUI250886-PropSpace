# PropSpace Backend

Node.js + Express + MongoDB API for PropSpace.

## Setup

```bash
npm install
cp .env.example .env
# fill in MONGO_URI - see ../MONGODB_SETUP.md
npm run dev
```

Runs on `http://localhost:5000` by default.

## Folder structure

```
backend/
├── config/db.js              MongoDB connection
├── models/                   Mongoose schemas
│   ├── User.js
│   ├── Property.js
│   ├── Favorite.js
│   ├── Conversation.js
│   ├── Message.js
│   ├── Notification.js
│   ├── Transaction.js
│   └── Booking.js
├── controllers/               Business logic, one file per resource
├── routes/                    Express routers, one file per resource
├── middleware/
│   ├── authMiddleware.js       protect (required auth) + optionalAuth
│   └── errorMiddleware.js      notFound (404) + errorHandler (everything else)
├── utils/notify.js             Shared helper to create notifications
└── server.js                   App entry point, mounts everything
```

## Authentication

All protected routes expect a header:
```
Authorization: Bearer <token>
```
The token is returned from `/api/auth/register` and `/api/auth/login`.

## Full API Reference

### Auth — `/api/auth`
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/register` | Public | Create a new account. Body: `{ username, email, password }` |
| POST | `/login` | Public | Log in. Body: `{ email, password }` |
| GET | `/me` | Private | Get the currently logged in user |

### Users — `/api/users`
| Method | Route | Access | Description |
|---|---|---|---|
| PUT | `/profile` | Private | Update `{ username, phone, avatar }` |
| PUT | `/change-password` | Private | Body: `{ currentPassword, newPassword }` — verifies old password first |

### Properties — `/api/properties`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Public | List all properties. Query params: `city`, `type`, `minPrice`, `maxPrice` |
| POST | `/` | Private | Create a property |
| GET | `/my-listings` | Private | Properties owned by the logged in user |
| GET | `/:id` | Public | Get one property by id |
| PUT | `/:id` | Private (owner only) | Update a property — 403 if you're not the owner |
| DELETE | `/:id` | Private (owner only) | Delete a property — 403 if you're not the owner |

Property body shape:
```json
{
  "title": "Modern 2 Bedroom Apartment",
  "description": "...",
  "price": 250000,
  "city": "Douala",
  "country": "Cameroon",
  "type": "Apartment",
  "bedrooms": 2,
  "bathrooms": 2,
  "area": 120,
  "images": ["https://..."]
}
```

### Favorites — `/api/favorites`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Private | Get the logged in user's favorited properties |
| POST | `/:propertyId` | Private | Add a property to favorites |
| DELETE | `/:propertyId` | Private | Remove a property from favorites |

### Messages — `/api/messages`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/conversations` | Private | List the logged in user's conversations |
| POST | `/conversations` | Private | Start a conversation. Body: `{ recipientId, text, propertyId? }` |
| GET | `/conversations/:id` | Private | Get all messages in a conversation |
| POST | `/conversations/:id` | Private | Send a message. Body: `{ text }` |

### Notifications — `/api/notifications`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Private | List the logged in user's notifications |
| PUT | `/:id/read` | Private | Mark one notification as read |
| PUT | `/read-all` | Private | Mark all as read |

Notifications are created automatically by the backend (not user-submitted)
when: someone messages you, someone views your property, or someone
requests to book your property.

### Wallet — `/api/wallet`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Private | Get balance + last 50 transactions |
| POST | `/top-up` | Private | Body: `{ amount }` — adds to balance |
| POST | `/withdraw` | Private | Body: `{ amount }` — fails with 400 if insufficient balance |

### Bookings — `/api/bookings`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Private | Get the logged in user's bookings (as guest) |
| POST | `/` | Private | Create a booking. Body: `{ propertyId, date, guests, amount, paymentMethod }` — deducts wallet balance if `paymentMethod` is `"Wallet"` |
| GET | `/:id` | Private (guest or host) | Get one booking |
| PUT | `/:id` | Private (guest or host) | Update status: `Pending \| Confirmed \| Completed \| Cancelled`. Cancelling a wallet-paid booking automatically refunds the guest |

## Status codes used throughout

- `200` — successful GET/PUT/DELETE
- `201` — successful POST (resource created)
- `400` — bad request / validation failure
- `401` — missing or invalid JWT
- `403` — valid JWT, but not allowed to act on this resource (not the owner)
- `404` — resource not found

## Database models (quick reference)

- **User** — username, email, password (hashed), phone, avatar, walletBalance
- **Property** — title, description, price, city, country, type, images,
  bedrooms, bathrooms, area, status, owner (ref User)
- **Favorite** — user (ref User), property (ref Property) — unique pair
- **Conversation** — participants (ref User[]), property (ref Property),
  lastMessage, lastMessageAt
- **Message** — conversation (ref Conversation), sender (ref User), text, readBy
- **Notification** — user (ref User), type, title, text, relatedProperty,
  relatedConversation, isRead
- **Transaction** — user (ref User), type, amount, description, relatedBooking
- **Booking** — property (ref Property), guest (ref User), host (ref User),
  date, guests, amount, paymentMethod, status
