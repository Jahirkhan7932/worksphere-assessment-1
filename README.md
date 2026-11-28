# WorkSphere - Assessment 01: Frontend Architecture

## Setup Instructions
1. Navigate to the frontend root folder (where `package.json` is located).
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the development server.
4. Open `http://localhost:3000` in your browser.

## How to Test the App (Evidence)
1. Go to `http://localhost:3000/login`.
2. Click "Login as Platform Admin" or "Login as Org Owner".
3. Notice that you are redirected to your specific dashboard (`/platform` or `/org`).
4. **Security Test:** Try to manually type the other URL (e.g., if logged in as Admin, type `/org`). The middleware will block you and redirect you back to your own dashboard.

## Design Decisions
- **Role-Based Routing:** The app uses Next.js Route Groups `(platform)` and `(org)` to separate layouts based on user roles.
- **Middleware over Layout Checks:** Route protection is handled in `middleware.ts` rather than inside the layout files. In Next.js App Router, layouts and pages render in parallel; a redirect in a layout does not prevent the page from rendering server-side. Middleware runs *before* the request reaches the page, ensuring true security.
- **Server vs Client Components:** Layouts and dashboards are Server Components for security and performance. The Login page is a Client Component (`'use client'`) because it requires `useRouter` and browser APIs to set cookies.
- **Testing:** We use Vitest for unit testing the role layout logic.

## Automated Tests
Run `npx vitest run` to see the tests for the `getLayoutForRole` utility function pass. (3 tests covering success and boundary cases).