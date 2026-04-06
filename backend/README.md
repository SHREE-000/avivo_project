# Avivo AI – Users API (Backend)

A Node.js/Express REST API that serves a user list stored in a MySQL database, designed to mirror the shape of [dummyjson.com/users](https://dummyjson.com/users).

---

## Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/users` | Fetch all users (supports `?search=`, `?limit=`, `?skip=`) |
| `GET` | `/users/:id` | Fetch a single user by ID |
| `GET` | `/health` | Health-check endpoint |

### Query Parameters for `GET /users`

| Param | Type | Default | Description |
|---|---|---|---|
| `search` | string | `""` | Filter by name, company, role, or country |
| `limit` | number | `30` | Max records to return (capped at 100) |
| `skip` | number | `0` | Pagination offset |

### Example Response

```json
{
  "users": [
    {
      "id": 1,
      "firstName": "Emily",
      "lastName": "Johnson",
      "email": "emily.johnson@x.dummyjson.com",
      "phone": "+81 965-431-3024",
      "age": 28,
      "gender": "female",
      "image": "https://dummyjson.com/icon/emilys/128",
      "company": {
        "name": "Dooley, Kozey and Cronin",
        "department": "Support",
        "title": "Support Specialist"
      },
      "address": {
        "address": "626 Main Street",
        "city": "Phoenix",
        "state": "Mississippi",
        "country": "United States",
        "postalCode": "29112"
      }
    }
  ],
  "total": 30,
  "skip": 0,
  "limit": 30
}
```

---

## Tech Stack

- **Node.js 18+** / **Express 4**
- **mysql2** – promise-based MySQL driver
- **helmet** – HTTP security headers
- **cors** – cross-origin resource sharing
- **morgan** – request logging
- **dotenv** – environment variable loading

---

## Project Structure

```
backend/
├── src/
│   ├── index.js                     # Express app + server bootstrap
│   ├── db/
│   │   └── connection.js            # MySQL connection pool
│   ├── routes/
│   │   └── users.js                 # Route definitions
│   ├── controllers/
│   │   └── usersController.js       # Business logic (getUsers, getUserById)
│   └── middleware/
│       └── errorHandler.js          # Global error & 404 handlers
├── migrations/
│   ├── migrate.js                   # Creates DB + users table
│   ├── seed.js                      # Inserts 30 sample users
│   └── dump.sql                     # SQL dump (alternative to migrate+seed)
├── .env.example                     # Environment variable template
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+
- **MySQL** 8.0+ running locally (or a remote instance)

### 1 · Configure environment

```bash
cd backend
cp .env.example .env
```

Edit `.env` and fill in your MySQL credentials:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=avivo_users
PORT=5000
NODE_ENV=development
```

### 2 · Install dependencies

```bash
npm install
```

### 3a · Option A — Run migrations + seed

```bash
npm run migrate   # Creates the database and users table
npm run seed      # Inserts 30 sample users
```

### 3b · Option B — Import SQL dump directly

```bash
mysql -u root -p < migrations/dump.sql
```

### 4 · Start the server

```bash
# Development (auto-restart on file changes)
npm run dev

# Production
npm start
```

The API will be available at **http://localhost:5000**.

---

## Security Practices

- All database queries use **parameterised statements** via `mysql2` — no raw string interpolation, preventing SQL injection.
- **Helmet** sets secure HTTP headers (X-Frame-Options, CSP, etc.).
- Sensitive config (DB credentials, port) is loaded from `.env` and never hardcoded.
- `CORS` is restricted to the frontend origin (`http://localhost:3000` by default).
- Error messages in production mode are generic — stack traces are never exposed to clients.

---

## Database Schema

```sql
CREATE TABLE users (
  id                  INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  first_name          VARCHAR(80)      NOT NULL,
  last_name           VARCHAR(80)      NOT NULL,
  email               VARCHAR(255)     NOT NULL UNIQUE,
  phone               VARCHAR(30),
  age                 TINYINT UNSIGNED,
  gender              ENUM('male','female','other'),
  image_url           VARCHAR(512),
  company_name        VARCHAR(150),
  company_department  VARCHAR(100),
  role                VARCHAR(100),
  address_line        VARCHAR(255),
  city                VARCHAR(100),
  state               VARCHAR(100),
  country             VARCHAR(100),
  postal_code         VARCHAR(20),
  created_at          TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);
```
