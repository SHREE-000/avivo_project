# Avivo AI – User Management System

Full-stack submission for the **Senior Developer / Development Lead** technical assessment.

---

## Repository Structure

```
avivo-project/
├── frontend/          # React app (Part 1)
│   ├── src/
│   │   ├── api/           # Axios API layer
│   │   ├── components/    # Reusable UI components
│   │   ├── hooks/         # Custom React hooks
│   │   └── utils/         # Chakra UI theme
│   └── README.md
│
├── backend/           # Node.js / Express API (Part 2)
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── db/            # MySQL connection pool
│   │   ├── middleware/     # Error handling
│   │   └── routes/        # Express routes
│   ├── migrations/        # DB migration, seed & SQL dump
│   └── README.md
│
└── README.md          # ← You are here
```

---

## Quick Start

### Frontend

```bash
cd frontend
npm install
npm start           # http://localhost:3000
```

### Backend

```bash
cd backend
cp .env.example .env   # fill in your DB credentials
npm install
npm run migrate        # create DB + table
npm run seed           # insert sample data
npm run dev            # http://localhost:5000
```

---

## Part 1 – Frontend Checklist

- [x] React app consuming `https://dummyjson.com/users`
- [x] Displays name, company name, role, country
- [x] Refresh button re-fetches from API
- [x] Search box filters by name, company, role, country
- [x] "+" Add User button inserts a static record into local state
- [x] Delete button removes user from displayed list (local state)
- [x] Axios for HTTP requests
- [x] Chakra UI for components and theming
- [x] Reusable components (`UserCard`, `SearchBar`, `StatsBar`, `EmptyState`, `ErrorBanner`)
- [x] Custom hooks (`useUsers`, `useSearch`)
- [x] Clean use of `useState`, `useEffect`, `useCallback`, `useMemo`
- [x] README with setup instructions

## Part 2 – Backend Checklist

- [x] Node.js/Express API
- [x] MySQL database with a well-designed users table
- [x] `GET /users` endpoint (with optional `?search=`, `?limit=`, `?skip=`)
- [x] `GET /users/:id` single-user endpoint
- [x] Response shape mirrors dummyjson.com/users
- [x] Environment variables via `.env` / `dotenv`
- [x] Graceful error handling (DB errors, 404s, validation)
- [x] SQL injection prevention via parameterised queries
- [x] Security headers via Helmet
- [x] SQL dump file (`migrations/dump.sql`) for easy import
- [x] Migration + seed scripts
- [x] README with setup and usage instructions

---

## Author

Prepared as part of the Avivo AI Technology hiring process.
