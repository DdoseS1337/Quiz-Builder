# Quiz Builder Backend

Backend service for the **Quiz Builder** application.  
It provides REST API endpoints to create, list, retrieve, and delete quizzes with multiple question types.

---

## 📦 Tech Stack

- [NestJS](https://nestjs.com/) — Node.js framework
- [Prisma](https://www.prisma.io/) — ORM
- PostgreSQL (default)
- TypeScript
- Swagger (auto-generated API docs)

---

## ⚙️ Requirements

- Node.js ≥ 20
- [pnpm](https://pnpm.io/) (package manager)
- PostgreSQL ≥ 14

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
cd backend
pnpm install
```

### 2. Configure environment

Create a .env file inside backend/:

```
# PostgreSQL connection
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/quiz_builder?schema=public"

# Alternatively, use SQLite for local dev:
# DATABASE_URL="file:./dev.db"

PORT=4000
```

### 3. Run database migrations

```bash
pnpm prisma migrate dev --name init
pnpm prisma generate
```

### 4. Start the server

```bash
# Development mode (with hot-reload)
pnpm start:dev

# Build and run production
pnpm build
pnpm start
```

The server will start at http://localhost:4000 (or the port specified in your .env file).

### 5. Swagger API docs

Visit http://localhost:4000/api for interactive API documentation.
