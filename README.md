# TechShop — Simple E-Commerce Application

A clean, beginner-friendly, secure full-stack e-commerce application built with a **Node.js/Express** backend and a **Vanilla HTML/CSS/JavaScript** frontend. 

The application uses **MongoDB** with Mongoose for data persistence, **JWT (JSON Web Tokens)** for session security, **bcryptjs** for password encryption, and **localStorage** to manage shopping cart items inside the browser.

---

## Tech Stack

### Backend
* **Node.js** & **Express.js** — REST API endpoints and static file hosting.
* **MongoDB** & **Mongoose** — Database storage and object schemas.
* **jsonwebtoken** — Secure token-based session signatures.
* **bcryptjs** — Hashing password credentials safely.

### Frontend
* **HTML5** — Semantic page architecture.
* **Vanilla CSS3** — A custom modern dark slate design system (custom variables, responsive grids, hover scales, blurred glassmorphism navigations, and toast notifications).
* **Vanilla JavaScript** — `fetch()` async API calls, dynamic DOM manipulation, and `localStorage` state control.

---

## Features

1. **Product Feed**: Displays responsive grid cards of products with real-time stock indicators.
2. **Product Details**: Individual landing pages displaying description, cost, and stock verification.
3. **Cart Management**: Add to cart, increment/decrement quantities (capped at actual database stock levels), item deletion, and auto subtotal/tax/shipping price calculations.
4. **User Auth**: Secured user signup and login forms storing JWTs inside browser storage.
5. **COD Checkout**: Checkout form with address details and order summaries enforcing Cash on Delivery payments.
6. **Order History**: User profile panel displaying account credentials and chronological past order history.

---

## Project Structure

```text
E-commerce store/
├── backend/
│   ├── config/
│   ├── controllers/
│   │   ├── orderController.js
│   │   ├── productController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   └── userRoutes.js
│   ├── scripts/
│   │   └── seedProducts.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── cart.js
│   │   ├── checkout.js
│   │   ├── common.js
│   │   ├── login.js
│   │   ├── product-detail.js
│   │   ├── products.js
│   │   └── register.js
│   ├── cart.html
│   ├── checkout.html
│   ├── index.html
│   ├── login.html
│   ├── product.html
│   ├── profile.html
│   └── register.html
├── .gitignore
└── README.md
```

---

## Local Installation & Setup

### Prerequisites
* [Node.js](https://nodejs.org) (v16+)
* [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally on port `27017`

### 1. Configure Environments
Navigate into the `backend/` folder and copy the template environment file:
```bash
cd backend
cp .env.example .env
```
Inside `.env`, verify details:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce_beginner
JWT_SECRET=your_jwt_secret_key_here
```

### 2. Install Dependencies
Install all required Node modules inside the `backend/` directory:
```bash
npm install
```

### 3. Seed Products Database
Run the seed script to clean any existing items and populate your database with 5 featured tech products:
```bash
npm run seed
```

### 4. Start the Application
Start the development server with Nodemon active:
```bash
npm run dev
```
Open your browser and navigate to:
```
http://localhost:5000
```
*Note: The backend Express server hosts your HTML/CSS/JS frontend pages statically from the `frontend/` folder.*

---

## API Endpoints Reference

### Products
* `GET /api/products` — Retrieve all seeded products.
* `GET /api/products/:id` — Retrieve details for a single product.

### Users & Auth
* `POST /api/users` — Register a new account.
* `POST /api/users/login` — Login and receive a JWT.
* `GET /api/users/profile` — Get logged-in user profile details (Protected).

### Orders
* `POST /api/orders` — Create a Cash on Delivery order (Protected).
* `GET /api/orders/myorders` — Fetch logged-in user's past orders (Protected).

---

## Deployment (Render & MongoDB Atlas)

### 1. Cloud Database (MongoDB Atlas)
1. Register a free account at [MongoDB Atlas](https://www.mongodb.com).
2. Deploy a free tier cluster and create a database user.
3. In **Network Access**, allow access from anywhere (`0.0.0.0/0`).
4. Copy the connection string (`mongodb+srv://...`).

### 2. Seeding production
Temporarily paste your Atlas connection string inside your local `backend/.env` under `MONGO_URI` and run:
```bash
npm run seed
```

### 3. Cloud Hosting (Render)
1. Push your project code to a **GitHub** repository.
2. Sign up on [Render](https://render.com) and create a new **Web Service**.
3. Choose your repository and enter the configuration values:
   * **Root Directory**: `backend`
   * **Build Command**: `npm install`
   * **Start Command**: `npm start`
4. Under **Environment Variables**, add:
   * `NODE_ENV` = `production`
   * `MONGO_URI` = `[your Atlas connection string]`
   * `JWT_SECRET` = `[your secure random signature key]`
5. Click **Deploy**. Your app will build and go live at `https://[your-app-name].onrender.com`!
