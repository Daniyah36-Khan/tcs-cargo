# TCS Cargo Services Management System

A production-quality front-end for a cargo/shipment management system, built with React + Vite. There's no real backend — all data (orders, customers, session, theme) is persisted in the browser's `localStorage`, with a mock service layer that mimics async API calls (including artificial delay, so loading states are visible).

## Tech stack

- **React 19** with Vite (not CRA)
- **React Router v6** for routing, incl. protected routes
- **Tailwind CSS** for styling (utility classes only, no inline styles)
- **Context API** for global state: auth, orders, customers, theme
- **Axios** — a configured instance is included at `src/services/api.js` as the seam for a real backend later; the mock services currently talk to `localStorage` directly
- **Recharts** for the dashboard bar and pie charts
- **react-hot-toast** for notifications
- **jsPDF + jspdf-autotable** for PDF export; a hand-rolled CSV exporter for CSV

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. Log in with the seeded demo account:

- **Email:** `admin@tcs.com`
- **Password:** `admin123`

To build for production: `npm run build` (output in `dist/`). To preview that build: `npm run preview`.

## Folder structure

```
src/
  assets/
  components/
    Navbar/          top bar: hamburger, dark-mode toggle, user menu
    Sidebar/          collapsible, responsive, active-link highlighting
    Card/             generic Card + StatCard
    Table/            reusable table: sorting, pagination (search is handled by each page)
    Modal/            generic modal for confirmations/forms
    Button/           primary/secondary/danger/outline variants
    StatusBadge/       consistent status pill used on Dashboard, Orders, Tracking
    Timeline/          shipment route timeline (signature UI element)
    Spinner/           loading spinner, incl. full-page variant
    ProtectedRoute/    redirects to /login when not authenticated
    AppLayout.jsx      shared shell (sidebar + navbar + <Outlet />)
  pages/
    Login/
    Dashboard/
    Orders/            list + OrderForm.jsx (shared create/edit form)
    Tracking/
    Customers/          list + CustomerForm.jsx (shared create/edit form)
    Profile/
  context/
    AuthContext.jsx
    ThemeContext.jsx
    OrdersContext.jsx
    CustomersContext.jsx
  services/
    storage.js          localStorage get/set/remove wrapper
    seedData.js          demo orders + customers seeded on first run
    authService.js
    orderService.js
    customerService.js
    api.js               pre-configured Axios instance (unused by mocks, kept as a seam)
  utils/
    trackingId.js        sequential per-day tracking ID generator
    dateFormatters.js
    validators.js
    exportOrders.js       CSV / PDF export helpers
  App.jsx
  main.jsx
```

## Features implemented

**Login**
- Email format + required-field validation
- "Remember me" checkbox; session persists in `localStorage` regardless, so a refresh keeps you logged in
- Redirects to the originally requested page (or Dashboard) after login; all other routes are protected

**Dashboard**
- Stat cards: Total Orders, Pending, In Transit, Delivered
- Bar chart (orders booked over the last 7 days) and pie chart (orders by status), both via Recharts
- Recent orders table (last 8)

**Create/Edit Order**
- Sender / Receiver / Parcel sections in one reusable `OrderForm`, used in a modal for both create and edit
- Tracking ID auto-generated as `TCS-YYYYMMDD-0001`, sequential per calendar day (counter stored in `localStorage`)
- Full validation before save

**Order Tracking**
- Search by tracking ID
- Dynamic vertical timeline (Booked → Picked Up → In Transit → Out for Delivery → Delivered) with timestamps for completed steps
- Status badge with consistent per-status color

**Customers**
- Full CRUD (add, edit, delete, view details in a modal)
- Search by name, phone, or email
- Paginated table

**Profile & Settings**
- Update name, email, phone (avatar shows initials as a placeholder)
- Change password form (UI only — there's no real auth backend to verify against)
- Dark mode toggle, persisted in `localStorage`, applied app-wide via Tailwind's `class` strategy

**Cross-cutting**
- Every list (Orders, Customers) supports search, filtering (Orders also has a status filter), sorting, and pagination
- Loading spinners on every simulated async action (`setTimeout` in the mock services)
- Toast notifications on create/update/delete success or failure
- Responsive layout: sidebar collapses to a hamburger-triggered off-canvas panel on mobile
- Dark mode covers the whole app, not just the navbar

## Bonus features implemented

1. ✅ Dark mode (full theme, not just navbar)
2. ✅ Pagination (Orders + Customers)
3. ✅ Loading spinners
4. ✅ Toast notifications
5. ✅ Charts on Dashboard (bar + pie)
6. ✅ Export orders to CSV and PDF (buttons on the Orders page, respect the current search/filter)

## Notes on the mock data layer

`services/seedData.js` seeds five customers and seven orders (spanning every status) into `localStorage` the first time the app loads. Everything you create, edit, or delete afterwards persists across reloads in the same browser. To reset to a clean slate, clear site data / localStorage for this origin, or open the app in a private window.

## Known limitations

- There's no real backend or authentication — anyone with the demo credentials (shown on the login screen) can sign in, and "change password" doesn't actually gate anything.
- Data is per-browser (`localStorage`), not shared across devices or users.
