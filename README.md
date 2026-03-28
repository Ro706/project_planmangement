# 🗓️ Plan Manager - Production-Grade SaaS App

Plan Manager is a professional, high-performance Planning Management application designed with a focus on modern architecture, smooth UX, and scalable infrastructure. It provides a seamless interface for managing tasks using a Kanban-style board, enhanced by GSAP animations and a robust backend.

## 🚀 Features

### 🔐 Secure Authentication
- **NextAuth.js Integration**: Full authentication flow using JWT-based sessions.
- **Secure Registration**: User signup with hashed passwords via `bcryptjs`.
- **Protected Routes**: Middleware-driven route protection ensuring only authorized users access the dashboard.

### 📊 Dynamic Kanban Dashboard
- **Drag-and-Drop Management**: Intuitive task movement across "Pending", "In Progress", and "Completed" columns.
- **Optimistic Updates**: Real-time UI feedback powered by **Zand** state management, synchronized with the server via **Next.js Server Actions**.
- **Task Properties**: Support for Title, Description, Priority (Low, Medium, High), and Status tracking.

### ✨ Premium UI/UX
- **GSAP Animations**: Professional staggered entrance animations, smooth transitions, and interaction-driven effects.
- **Modern SaaS Aesthetics**: A clean, dark-themed interface built with **Tailwind CSS**.
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices.

### ⚡ Performance & Scalability
- **Redis Caching**: High-speed caching layer for plan data to reduce database load.
- **Prisma ORM 7**: Modern database management with PostgreSQL using the latest Driver Adapter architecture.
- **Dockerized Infrastructure**: One-command setup for the entire database and caching environment.

---

## 🏗️ Architecture & Flow

```mermaid
graph TD
    %% Client Side
    subgraph Client [Client Browser]
        UI[Next.js App Router UI]
        GSAP[GSAP Animations]
        State[Zustand State Store]
    end

    %% Server Side
    subgraph Server [Next.js Server]
        Actions[Server Actions / API]
        Auth[NextAuth.js]
        Cache[(Redis Cache)]
    end

    %% Database Layer
    subgraph Data [Data Layer]
        ORM[Prisma ORM 7]
        DB[(PostgreSQL)]
    end

    %% Interactions
    UI -- 1. Interaction / Form --> Actions
    UI -- 2. Optimistic UI Update --> State
    Actions -- 3. Verify Auth --> Auth
    Auth -- 4. Query User --> ORM
    Actions -- 5. Cache Check/Set --> Cache
    Actions -- 6. Persistent Update --> ORM
    ORM -- 7. SQL Command --> DB
    Actions -- 8. Revalidate Path --> UI
```

---

## 🛠️ Tech Stack

- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS
- **Animations**: GSAP
- **Backend**: Next.js Server Actions & API Routes
- **Database**: PostgreSQL with Prisma ORM 7
- **Caching**: Redis (ioredis)
- **Auth**: NextAuth.js (JWT Strategy)
- **Forms**: React Hook Form + Zod Validation
- **State**: Zustand

---

## 🐳 Getting Started

### 1. Prerequisites
- Node.js 18+
- Docker & Docker Compose

### 2. Environment Setup
Create a `.env` file in the root:
```env
DATABASE_URL="postgresql://admin:password@localhost:5432/planmangement?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-change-me"
REDIS_URL="redis://localhost:6379"
```

### 3. Start Infrastructure
```bash
docker-compose up -d
```

### 4. Initialize Database
```bash
npx prisma generate
npx prisma db push
```

### 5. Run the Application
```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to start planning! 🚀
