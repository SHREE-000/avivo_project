# Avivo AI – User Dashboard (Frontend)

A React application that fetches and displays users from the [DummyJSON API](https://dummyjson.com/users), built with **Chakra UI**, **Axios**, and **Framer Motion**.

---

## Features

| Feature | Description |
|---|---|
| **User List** | Displays name, company, role, and country for every user |
| **Search** | Real-time filtering by name, company, role, or country |
| **Refresh** | Re-fetches the full list from the API on demand |
| **Add User** | Adds a static user record to local state (no API call) |
| **Delete User** | Removes any user from the displayed list (local state only) |
| **Animated cards** | Smooth enter/exit transitions via Framer Motion |
| **Dark theme** | Custom Chakra UI theme with brand green accent |
| **Stats bar** | Shows total vs currently displayed user count |

---

## Tech Stack

- **React 18** with hooks (`useState`, `useEffect`, `useCallback`, `useMemo`)
- **Chakra UI 2** – component library & theming
- **Axios** – HTTP client
- **Framer Motion** – animations

---

## Project Structure

```
src/
├── api/
│   └── users.js          # Axios instance + fetchUsers()
├── components/
│   ├── UserCard.jsx       # Individual user card (reusable)
│   ├── SearchBar.jsx      # Search input component
│   ├── StatsBar.jsx       # Total / showing stats
│   ├── EmptyState.jsx     # No-results placeholder
│   └── ErrorBanner.jsx    # Error alert banner
├── hooks/
│   ├── useUsers.js        # Fetch, add, delete state logic
│   └── useSearch.js       # Client-side search/filter
├── utils/
│   └── theme.js           # Chakra UI custom theme
├── App.jsx                # Root layout + orchestration
└── index.js               # React entry point
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and **npm** 9+

### Install & Run

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**.

### Build for Production

```bash
npm run build
```

The optimised output is written to `build/`.

---

## Environment Variables

No environment variables are required for the frontend — the app calls the public DummyJSON API directly.

If you want to point the API layer at your own backend (Part 2), update `src/api/users.js`:

```js
const dummyApi = axios.create({
  baseURL: "http://localhost:5000",   // your backend URL
});
```

---

## Design Decisions

- **Custom hooks** (`useUsers`, `useSearch`) keep `App.jsx` lean and all state logic reusable.
- **`React.memo`** on `UserCard` prevents unnecessary re-renders when other cards change.
- **`AnimatePresence`** from Framer Motion handles smooth card removal animations.
- The Chakra UI theme is extended in `utils/theme.js` — colours, fonts, and component defaults are all centralised there.
