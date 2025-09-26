# Simple E‑commerce Test Task

This project implements the required frontend (React) and backend (Node/Express) for a simple store: product listing, cart, and order placement.

## Prerequisites
- Node 18+

## Getting Started

Open two terminals.

1) Backend
```
cd backend
npm i
npm run start
```
The API will run at http://localhost:4000

2) Frontend
```
cd frontend
npm i
npm run dev
```
The app will run at the URL printed by Vite (e.g., http://localhost:5173 or 5174/5175 if busy).

The frontend expects the backend at http://localhost:4000. You can override with `VITE_API_URL` env variable.

## Features
- Product grid with image, name, description, price, and Add to Cart
- Cart page with quantity controls, per-item totals, and grand total
- Checkout form with required fields: first name, last name, address
- Order placement with backend validation and success/error messages
- Simple, maintainable structure without external state libraries

## Architecture Overview
- Backend (`backend/server.js`): Express app exposes `GET /api/products` (reads `products.json`) and `POST /api/orders` (validates with Zod and returns `{ message, total }`). Data is in-memory.
- Frontend (`frontend/`): React + Vite with routes `/` (products) and `/cart` (cart + checkout).

## State Management
Location: `frontend/src/store.jsx`
- Uses React Context + `useReducer` for predictable updates and derived totals.
- State shape: `{ items: Array<{ id, name, price, quantity }> }`.
- Reducer actions:
  - `add(product)` → increments quantity if exists; else adds with `quantity:1`.
  - `remove(id)` → removes line.
  - `dispatch({ type: 'setQty', id, quantity })` → updates quantity to a positive integer.
  - `dispatch({ type: 'clear' })` → empties cart after a successful order.
- Derived values (memoized):
  - `totalQuantity` → header badge: `Cart (N)`.
  - `totalPrice` → grand total on cart page.
- Notifications: `message` string in context; `add/remove` set short-lived toasts (1.8s). `App.jsx` renders a `Toast` component that listens to this message.

## Data Flow
- Product list: `frontend/src/api.js` → `fetchProducts()` calls `GET /api/products`.
- Order: `placeOrder(order)` posts `{ firstName, lastName, address, items }` to `POST /api/orders`.
- On success: cart is cleared and a success message with computed total is shown on the cart page.

## Assets and Images
- Put images in `frontend/public/`. Vite serves them at the site root.
- Example: `frontend/public/headphones.jpeg` is reachable at `/headphones.jpeg`.
- Therefore, in `backend/products.json` use paths like `"/headphones.jpeg"` (not local filesystem paths). The backend only returns strings; the browser fetches the asset from the frontend dev server.

## UI/Design Guidelines Implemented
- Minimalist, dependency-free inline styles for portability.
- Global layout: sticky header with app name and cart count. Content centered with max-width 1000px.
- Products (`src/pages/Products.jsx`):
  - Responsive grid `repeat(auto-fill, minmax(230px, 1fr))`.
  - Card with soft shadow, rounded corners; image with price badge.
  - Loading skeletons and styled error message.
  - Clear call-to-action button “Add to Cart”.
- Cart (`src/pages/Cart.jsx`):
  - Two card sections: items list and checkout form.
  - Row grid with quantity input, line total, and remove action.
  - Totals emphasized; submit button disabled when loading or empty.
  - Inline success/error feedback and global toasts.

## Routing
- `src/main.jsx`: BrowserRouter with routes `/` (Products) and `/cart` (Cart).
- `App.jsx`: Wraps routes in `CartProvider`, renders `Header` and `Toast`.

## Error Handling
- Frontend: network errors → friendly messages; loading skeletons; optional image fallback.
- Backend: Zod schema returns 400 with structured `issues` for invalid requests.

## Extensibility
- Persist cart to `localStorage` in `CartProvider`.
- Add `+`/`−` buttons for quantity on product cards.
- Extract styles to CSS modules or a utility framework (e.g., Tailwind) if desired.
- Replace basic toast with a queue or a library for multi-message UX.

## Project Structure
```
Task/
  backend/
    server.js            # Express app, /api/products and /api/orders
    products.json        # In-memory product data
    package.json
  frontend/
    index.html           # Vite entry file
    public/              # Static assets served at site root
      bs.jpeg
      sw.jpeg
      headphones.jpeg
      charger.webp
    src/
      main.jsx           # Router bootstrap
      App.jsx            # Layout + header + toast
      api.js             # API helpers
      store.jsx          # Cart state + notifications
      pages/
        Products.jsx     # Product grid
        Cart.jsx         # Cart + checkout
    package.json
  README.md
```

## API Documentation

### GET /api/products
Returns the list of products.

Response 200
```json
[
  {
    "id": 1,
    "name": "Wireless Headphones",
    "image": "/headphones.jpeg",
    "description": "Comfortable over-ear wireless headphones with noise cancellation.",
    "price": 79.99
  }
]
```

Notes:
- Images in `frontend/public` are served by Vite at `/`. So `frontend/public/headphones.jpeg` is available at `/headphones.jpeg`.
- `products.json` should use web paths such as `/headphones.jpeg` (not local filesystem paths).

### POST /api/orders
Places an order. Validates required fields using Zod.

Request
```json
{
  "firstName": "Ada",
  "lastName": "Lovelace",
  "address": "Somewhere on Earth",
  "items": [
    { "id": 1, "name": "Wireless Headphones", "price": 79.99, "quantity": 2 }
  ]
}
```

Response 200
```json
{ "message": "Order placed successfully", "total": 159.98 }
```

Response 400 (example)
```json
{
  "message": "Validation failed",
  "issues": [ { "path": "firstName", "message": "First name is required" } ]
}
```

## Frontend Behavior
- Product page shows a minimalist card UI with image, price badge, and Add to Cart.
- Cart page shows line items, quantity inputs, line totals, and grand total.
- Checkout form requires first name, last name, and address; shows success/error messages from backend.
- Notifications: small toast appears on add/remove cart actions.

## Environment Variables
- `VITE_API_URL` (frontend): override backend base URL, default `http://localhost:4000`.
- `PORT` (backend): override API port, default `4000`.

## Common Issues & Fixes
- 404 on Vite port: Use the latest port printed in the terminal (it auto-increments if ports are busy).
- Images not displaying: Ensure `products.json` uses paths like `/headphones.jpeg` and the files exist in `frontend/public` with exact casing. Try opening the file directly in the browser, e.g., `http://localhost:5173/headphones.jpeg`.
- Validation errors when ordering: Fill out all required fields; quantities must be positive integers.

## Scripts
Backend:
```
npm run start   # node server.js
npm run dev     # node --watch server.js
```

Frontend:
```
npm run dev     # start Vite dev server
npm run build   # production build
npm run preview # preview built app
```

## Notes
- No authentication is required for this task.
- Data is stored in-memory; restarting the backend resets any changes.

