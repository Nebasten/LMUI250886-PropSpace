# PropSpace Frontend

React (Vite) + Tailwind CSS v4 frontend for PropSpace.

## Setup

```bash
npm install
cp .env.example .env
# VITE_API_URL defaults to http://localhost:5000/api - update if your
# backend runs somewhere else
npm run dev
```

Runs on `http://localhost:5173` by default. Make sure the backend
(see ../backend/README.md) is running first.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

## Folder structure

```
src/
├── components/     Reusable UI components
│   ├── PropertyCard.jsx
│   ├── FormInput.jsx
│   ├── BottomNav.jsx
│   ├── BackHeader.jsx
│   ├── MobileLayout.jsx
│   ├── ProtectedRoute.jsx
│   ├── States.jsx        (Loader, ErrorMessage, EmptyState)
│   ├── Toast.jsx
│   └── Icons.jsx
├── context/
│   ├── AuthContext.jsx        Global auth state + login/register/logout
│   └── FavoritesContext.jsx   Global favorites state, backed by the real API
├── hooks/
│   ├── useAuth.js
│   ├── useFavorites.js
│   └── useToast.js
├── pages/          One file per screen (21 screens total)
├── services/       Axios calls grouped by resource
│   ├── api.js              Axios instance with token interceptor
│   ├── authService.js
│   ├── propertyService.js
│   ├── favoriteService.js
│   ├── messageService.js
│   ├── notificationService.js
│   ├── walletService.js
│   └── bookingService.js
├── App.jsx          All routes, wraps everything in AuthProvider + FavoritesProvider
└── main.jsx          Entry point
```

## Routing

`react-router-dom` is used for navigation. Routes that require login are
wrapped in `<ProtectedRoute>`, which redirects to `/login` if there's no
logged in user (checked via `AuthContext`).

Public routes: `/`, `/login`, `/signup`, `/property/:id`, `/search`,
`/search-results`, `/help`.

Everything else (home, add/edit property, my properties, favorites,
messages, profile, settings, wallet, bookings, etc.) requires login.

## State management

- **AuthContext** — holds the logged in user, persists session to
  `localStorage` so refreshing the page doesn't log you out, exposes
  `login`, `register`, `logout`, `updateUserInState`.
- **FavoritesContext** — loads the logged in user's favorites from the
  backend on login, exposes `toggleFavorite` / `isFavorite` used by
  `PropertyCard` everywhere.

No other global state is used — everything else is local `useState` per page,
fetched fresh from the API on mount via `useEffect`.

## Styling

Tailwind CSS v4 (CSS-based config, no `tailwind.config.js`). Brand colors are
defined in `src/index.css` under `@theme`:
- `brand-purple` — `#6c4fd8`
- `brand-purple-dark` — `#5a3fc0`
- `brand-purple-light` — `#f1edfc`
- `brand-bg` — `#f7f7fb`
