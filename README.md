# 🍽 Culinary Compass

A full-stack Recipe Task Management platform built as part of a Software Developer Intern Assignment. Manage recipes with full CRUD operations, status tracking, and priority management.

---

## 🚀 Live Demo

> Frontend: `http://localhost:3000`  
> Backend API: `http://localhost:4000`

---

## 🛠 Tech Stack

| Layer | Technology | Reason |
|---|---|---|
| Frontend | Next.js 14 (App Router) | React framework with built-in routing, SSR, and Vercel deployment support |
| Backend | Express.js (Node.js) | Lightweight, fast REST API — keeps the whole project in one language (JavaScript) |
| ORM | Prisma | Type-safe database client with auto-generated migrations |
| Database | SQLite (dev) / PostgreSQL (prod) | SQLite needs zero setup locally; swap to PostgreSQL for production with one line |
| Styling | Tailwind CSS + Inline CSS | Tailwind for utility classes, inline styles for dynamic theme values |

---

## 📁 Folder Structure

```
culinary-compass/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma        # Database schema
│   ├── src/
│   │   ├── routes/
│   │   │   └── recipes.js       # All 5 CRUD API routes
│   │   └── index.js             # Express server entry point
│   ├── .env                    
│   └── package.json
│
└── frontend/
    ├── app/
    │   ├── page.tsx             # Main dashboard
    │   ├── layout.tsx           # Root layout
    │   └── globals.css          # Global styles
    ├── components/
    │   └── RecipeModal.tsx      # Add / Edit modal
    ├── lib/
    │   └── api.js               # All API call functions
    └── package.json
```

---

## ⚙️ Setup Steps

### Prerequisites

- Node.js v20 or higher
- npm v10 or higher

### 1. Clone the repository

```bash
git clone https://github.com/sid-651/culinary-compass.git
cd culinary-compass
```

### 2. Set up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:

```env
DATABASE_URL="file:./dev.db"
PORT=4000
```

Run the database migration:

```bash
npx prisma migrate dev --name init
```

Start the backend server:

```bash
npm run dev
# API running on http://localhost:4000
```

### 3. Set up the Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env.local` file in the `frontend/` folder:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Start the frontend:

```bash
npm run dev
# App running on http://localhost:3000
```

### 4. Open in browser

Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/recipes` | Fetch all recipes |
| GET | `/api/recipes/:id` | Fetch a single recipe |
| POST | `/api/recipes` | Create a new recipe |
| PUT | `/api/recipes/:id` | Update a recipe |
| DELETE | `/api/recipes/:id` | Delete a recipe |
| GET | `/api/health` | Health check |

### Example POST body

```json
{
  "title": "Truffle Risotto",
  "description": "Creamy arborio rice with black truffle",
  "status": "PENDING",
  "priority": "HIGH"
}
```

---

## 🗃 Database Schema

```prisma
model Recipe {
  id          String   @id @default(uuid())
  title       String
  description String
  status      String   @default("PENDING")   // PENDING | IN_PROGRESS | COMPLETED
  priority    String   @default("MEDIUM")    // LOW | MEDIUM | HIGH
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

> Note: Status and priority are stored as strings in SQLite (SQLite does not support enums). The allowed values are enforced at the application level.

---

## ✅ Features

- 📋 View all recipes in a sortable table
- ➕ Add new recipes via a modal form
- ✏️ Edit existing recipes inline
- 🗑 Delete recipes with confirmation
- 🔄 Update status directly from the table dropdown
- 📊 Live stat cards showing Pending / In Progress / Completed counts
- 🔍 Filter recipes by status
- ⚡ Loading and error states handled throughout
- 🌑 Dark themed UI with gold accent color scheme

---

## 🧠 Tech Decisions

**Why Express.js instead of Python FastAPI?**  
The assignment suggested FastAPI but allowed alternatives. Express.js was chosen to keep the entire project in JavaScript/TypeScript, reducing context switching and making the codebase easier to maintain for a single developer.

**Why Prisma instead of raw SQL?**  
Prisma provides a type-safe query API, auto-generates migrations from the schema file, and makes switching between SQLite (local) and PostgreSQL (production) a one-line change. This removes a large class of runtime database errors.

**Why SQLite for local development?**  
SQLite requires zero installation or configuration. A developer can clone the repo and run `npx prisma migrate dev` to have a fully working database in seconds, without needing a running database server.

**Why inline styles alongside Tailwind?**  
Dynamic values like status colors and priority indicators change based on data at runtime. These cannot be expressed as static Tailwind class names, so inline styles are used specifically for dynamic values while Tailwind handles layout and spacing.

---

## 🔮 Improvements I Would Make

1. **JWT Authentication** — Add a login/register flow so each user has their own recipe list. Protect all API routes with a middleware that verifies the JWT token on every request.

2. **PostgreSQL in Production** — Switch `DATABASE_URL` to a hosted PostgreSQL instance (e.g. Render, Supabase, or Railway) for production deployment instead of SQLite.

3. **Search functionality** — Add a search bar that filters recipes by title or description on the frontend, with an optional backend query parameter for server-side filtering.

4. **Pagination** — As the recipe list grows, add server-side pagination to the `GET /api/recipes` endpoint with `?page=` and `?limit=` query parameters.

5. **Input validation with Zod** — Add a schema validation library like Zod to the backend to validate all incoming request bodies and return clear error messages for invalid data.

6. **Docker setup** — Add a `Dockerfile` for the backend and a `docker-compose.yml` that spins up both the API and a PostgreSQL container with a single `docker compose up` command.

7. **Unit and integration tests** — Add Jest tests for all API routes and React Testing Library tests for frontend components to catch regressions early.

8. **Optimistic UI updates** — Instead of refetching all recipes after every action, update the local React state immediately and roll back on error for a snappier user experience.

9. **Image uploads** — Allow users to attach a photo to each recipe using Cloudinary or AWS S3 for storage.

10. **Role-based access** — Add admin and viewer roles so some users can only view recipes while others can create and delete them.

---

## 📦 Scripts

### Backend

```bash
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start in production mode
npx prisma studio          # Open visual database browser
npx prisma migrate dev     # Run pending migrations
```

### Frontend

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
```

---

## 👤 Author

**Sidharth S Salian**  
Software Developer Intern Assignment  
Stack: Next.js · Express.js · Prisma · SQLite
