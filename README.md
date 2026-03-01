# NextFaster E-Commerce Platform

A highly performant, themeable e-commerce template built using Next.js 15, Drizzle ORM, Neon Postgres Serverless, and Tailwind CSS. The interface features a custom premium emerald design language for a vibrant, fast user experience.

## ✨ Key Features

- **App Router & Server Components:** Built entirely on the Next.js 15 App router utilizing React Server Components (RSC) for optimized payload sizes and faster Time-To-Interactive.
- **Dynamic Database Operations:** Fully functional Postgres database integration via Drizzle ORM. Real-time querying, inserting, and relation-mapping using `@neondatabase/serverless` connected with WebSockets.
- **Authentication & Sessions:** Custom JWT-based authentication system storing secure sessions in HTTP-only cookies. Includes rate-limiting via Upstash Redis.
- **Cart & Order Management:** Fully functional e-commerce flows. Add/remove items persisting across sessions via signed cookies, followed by a secure checkout process that logs purchases and timestamps directly into relational database tables (`orders` & `order_items`).
- **Full Text Search:** Instant, debounced search functionality across 1,000,000+ products using PostgreSQL's native `tsvector` and `tsquery` full-text search capabilities.
- **Responsive Premium UI:** A carefully crafted design system using `lucide-react` iconography, Tailwind CSS for styling, and custom animations (`framer-motion` equivalent CSS) across all pages.

## 🗂️ Tech Stack

### Core

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Radix UI Primitives (shadcn/ui style)

### Data & Backend

- **Database:** [Neon Postgres](https://neon.tech) (Serverless PostgreSQL)
- **ORM:** [Drizzle ORM](https://orm.drizzle.team/docs/overview)
- **Caching & Rate Limiting:** [Upstash Redis](https://upstash.com/)
- **Image Storage:** [Vercel Blob Storage](https://vercel.com/docs/storage/vercel-blob)

## 📁 Project Structure

- `/src/app/` - Next.js App Router (Pages, Layouts, API Routes)
  - `/shop/` - Product browsing and categories
  - `/products/` - Dynamic individual product pages (`/[category]/[subcategory]/[product]`)
  - `/(login)/` - Sign-in/Sign-up server actions
  - `/api/search/` - PostgreSQL FTS API endpoint
  - `/order/` - Shopping cart and checkout page
  - `/order-history/` - Authenticated view for past purchases
- `/src/components/` - Reusable UI Components (Buttons, Inputs, Avatar, Search Bar)
- `/src/lib/` - Utility functions (Cart logic, Session management, Queries, DB actions)
- `/src/db/` - Database connection (`index.ts`) and Drizzle `schema.ts` definition

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js 18.18+ and `npm`, `pnpm`, or `yarn` installed. You will also need a Neon Postgres Database and an Upstash Redis database.

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
# or
pnpm install
```

2. Copy the sample environment file and set up your variables:

```bash
cp .env.example .env
```

_(You must fill in your `DATABASE_URL`, `POSTGRES_URL`, `KV_REST_API...`, and generate an `AUTH_SECRET`)_

3. Push the database schema to your Neon postgres instance:

```bash
npx drizzle-kit push
```

4. Start the development server (with Turbopack for faster compiling):

```bash
npm run dev
```

Visit `http://localhost:3000` to view the application.

## 📖 Workflows Documentation

If you are interested in the granular, technical steps taken for the core application functionalities (like how Authentication, Searching, and the Checkout processes operate between the Client and the Server cache), please refer to the document **[`app_workflows.md`](./app_workflows.md)** at the root of the project.

---

_Original template framework by [@ethanniser](https://x.com/ethanniser), [@RhysSullivan](https://x.com/RhysSullivan) and [@armans-code](https://x.com/ksw_arman). Modified with custom themes and full-stack flows._
