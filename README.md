# Matcharea

**A Matcha Marketplace Platform for Food & Beverage Businesses**

Matcharea is a web-based marketplace platform designed to help small and medium-sized food and beverage businesses showcase their products and manage customer orders.

The platform provides a customer-facing storefront with product browsing, customizable matcha drinks, shopping cart, and order placement. It also includes an administrative dashboard for managing products and customer orders.

## Features

### Customer Features
- Browse matcha products and product categories.
- View product descriptions and prices.
- Customize matcha drinks through the Matcha Builder.
- Add products and custom drinks to the shopping cart.
- Place customer orders.
- Track order status using an order ID.

### Admin Features
- Admin authentication using JWT.
- Password hashing with bcrypt.
- Protected admin dashboard.
- View and manage customer orders.
- Update order statuses.
- Add, edit, and delete products.

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React 19 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS 3 |
| Routing | React Router 7 |
| HTTP Client | Axios |
| Backend Runtime | Node.js |
| Backend Framework | Express 5 |
| Database | PostgreSQL |
| Authentication | JSON Web Token (JWT) |
| Password Hashing | bcryptjs |
| Database Client | node-postgres (pg) |

## Project Structure

```text
matcharea/
├── matcha-frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── matcha-backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middlewares/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- [PostgreSQL](https://www.postgresql.org/)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/cheetahengineer/matcharea.git
cd matcharea
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd matcha-backend
npm install
```

Create a `.env` file by copying the provided `.env.example` file.

Configure the environment variables:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE_NAME
JWT_SECRET=your_secure_random_secret
```

Replace the placeholder values with your PostgreSQL connection details and a secure JWT secret.

Make sure the PostgreSQL database and required application tables are prepared before starting the backend.

Start the backend development server:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd matcha-frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Available Scripts

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production frontend |
| `npm run lint` | Run ESLint checks |

### Backend

| Command | Description |
|---|---|
| `npm run dev` | Start the backend with Node.js watch mode |
| `npm start` | Start the backend server |

## Environment Variables

The backend requires the following environment variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL database connection string |
| `JWT_SECRET` | Secret key used to sign and verify JWT tokens |

**Security Note:** Never commit your actual `.env` file or expose database credentials and JWT secrets in a public repository.

## Project Status

**Current Status:** Local Development

Matcharea is currently developed and tested in a local environment. Public deployment is not yet available.

## Purpose

This project was developed as a portfolio project to demonstrate practical skills in full-stack web development, REST API development, database integration, authentication, and application management.

## Repository

[GitHub - Matcharea](https://github.com/cheetahengineer/matcharea)
## Application Screenshots

The following screenshots showcase Matcharea's main features, user interface, and administrative dashboard.

### 1. Homepage
![Matcharea Homepage](docs/Porto-Matcharea/Homepage.png)

### 2. Best Seller
![Best Seller Section](docs/Porto-Matcharea/BestSeller.png)

### 3. Our Menu
![Our Menu](docs/Porto-Matcharea/OurMenu.png)

### 4. Matcha Lab
![Matcha Lab](docs/Porto-Matcharea/MatchaLab.png)

### 5. Branding
![Matcharea Branding](docs/Porto-Matcharea/Branding.png)

### 6. Contact
![Contact Section](docs/Porto-Matcharea/Contact.png)

### 7. Admin Login
![Admin Login](docs/Porto-Matcharea/LoginAdmin.png)

### 8. Admin Dashboard
![Admin Dashboard](docs/Porto-Matcharea/Dashboard.png)