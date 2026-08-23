# MERN E-Commerce (Simple)

A small, working full-stack e-commerce app built with MongoDB, Express, React (Vite), and Node.js.

## Features
- Browse products, search by name
- Product detail page
- Cart (persisted in browser localStorage)
- User register/login (JWT auth)
- Checkout -> creates an order (Cash on Delivery)
- "My Orders" page
- Simple admin-only API routes to add/edit/delete products (via API, e.g. Postman)

## Folder structure
```
mern-ecommerce/
  backend/     -> Express + MongoDB API
  frontend/    -> React (Vite) client
```

## Prerequisites
- Node.js (v18+ recommended) installed
- MongoDB running locally (or a free MongoDB Atlas connection string)

## 1. Backend setup
```bash
cd backend
cp .env.example .env
# edit .env if needed (MONGO_URI, JWT_SECRET, PORT)
npm install
npm run seed     # optional: adds 4 sample products to the database
npm run dev       # starts server on http://localhost:5000
```

If you don't have `nodemon` globally and `npm run dev` fails, just use:
```bash
npm start
```

## 2. Frontend setup
Open a **second terminal**:
```bash
cd frontend
npm install
npm run dev       # starts on http://localhost:3000
```

The Vite dev server is already configured to proxy `/api` requests to `http://localhost:5000`, so the frontend and backend talk to each other automatically — no extra config needed.

## 3. Use the app
1. Open http://localhost:3000
2. Register a new account
3. Browse products (run `npm run seed` in backend first, or add products via API)
4. Add items to cart -> Checkout -> Place order
5. View "My Orders"

## Making a user an admin
By default all new users are regular users. To create an admin (so you can add/edit/delete products), open MongoDB (Compass or `mongosh`) and set `isAdmin: true` on a user document in the `users` collection. Then use tools like Postman with that user's JWT token to call:
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

## Notes
- This is intentionally kept simple (no payment gateway, no image upload — product images are just URLs). It's meant as a solid, working starting point you can extend.
- Cart data lives in the browser's localStorage, not the database.
