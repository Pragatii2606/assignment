# Assignment Project

This repository contains a Next.js application demonstrating admin authentication for an assignment.

## Features Implemented (1a: Authentication)

- Admin login page built using **Material UI (MUI)**.
- Authentication through **DummyJSON's** login API (`POST https://dummyjson.com/auth/login`).
- Integration with **NextAuth** using a Credentials provider.
- Token persisted in **Zustand** state and in `localStorage`.
- Successful login redirects users to a protected `/dashboard` route.
- Unauthenticated users are blocked from accessing dashboard routes.

## Setup & Usage

1. Clone the repository and change into the folder:
   ```bash
   git clone <your-repo-url>
   cd assignment
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file in the project root containing:
   ```env
   NEXTAUTH_SECRET=your-secret-here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open a browser at http://localhost:3000/login.
6. Use DummyJSON credentials (e.g. `kminchelle` / `0lelplR`).
7. Upon login you’ll land on `/dashboard`; use navigation links for users/products.

### Caching strategy

- List queries are cached in a simple in-memory map keyed by filter options. Results are also stored in `localStorage` so revisiting the page uses the cache instead of re-fetching.
- Caching avoids unnecessary API calls, speeds up navigation, and reduces load on the service during development.

### Notes

- All UI uses Material-UI components and is mobile-responsive.
- Pagination, search, and category filters rely on the DummyJSON API parameters, ensuring only needed data is loaded.

---

Continue extending the application or deploy it as needed.

## Notes

- The Next.js App Router is used; authentication checks occur on the server via `getServerSession` in layout files.
- State is managed with **Zustand** for:
  - Authentication (token storage)
  - Users list pagination/search
  - Products list pagination/search/filter
  The store includes async actions (fetchUsers, fetchProducts) which call the DummyJSON API directly.
  For performance we added both in-memory and localStorage caching to avoid repeated API calls for the same query parameters. Caching speeds up navigation and reduces network load.
  Zustand was chosen for its simplicity, small bundle size, and built-in async support; it has less boilerplate than Redux and works great for small–medium apps.
- Additional dashboard UI and data fetching can be built on top of this foundation.

---

Continue extending this project with the remaining assignment tasks.
