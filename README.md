# ⚙️ ShopEasy – E-commerce Backend

<h3 align="center">REST API for ShopEasy E-commerce Application</h3>

<p align="center">
  A backend application responsible for handling products, shopping cart operations, delivery options, checkout, orders and tracking.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js" alt="Node.js">
  <img src="https://img.shields.io/badge/REST-API-blue" alt="REST API">
  <img src="https://img.shields.io/badge/Status-Deployed-success" alt="Status">
</p>

---

## 🌐 Live API

**Backend URL:** https://ecommerce-backend-rh36.onrender.com

## 📌 About The Project

ShopEasy Backend is the server-side application of the ShopEasy e-commerce platform.

It provides REST APIs that connect the React frontend with the backend services. It handles product information, shopping cart operations, delivery options, payment summaries, order processing and order tracking.

## ✨ Features

- 📦 Retrieve product information.
- 🛒 Add products to the shopping cart.
- 🔄 Update cart item quantities.
- ❌ Remove products from the cart.
- 🚚 Retrieve available delivery options.
- 💰 Generate payment summaries.
- 🧾 Create customer orders.
- 📋 Retrieve order history.
- 📍 Retrieve order tracking information.
- 🔗 Provide REST API integration with the React frontend.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| JavaScript | Backend logic |
| Express.js | API framework, if used |
| REST API | Frontend and backend communication |
| npm | Package management |
| Git & GitHub | Version control |
| Render | Backend deployment |

## 📂 Project Structure

```text
ShopEasy-Backend/
│
├── data/
│   └── Database files
│
├── images/
│   └── Product images
│
├── scripts/
│   └── Database scripts
│
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

*Adjust this structure to match the actual backend repository.*

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_BACKEND_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the backend directory

```bash
cd ecommerce-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Example:

```env
PORT=3000
```

Add any additional database or configuration variables required by your backend.

### 5. Start the backend server

Use the start command configured in your `package.json`.

For example:

```bash
npm start
```

The backend will be available locally at:

```text
http://localhost:3000
```

## 🔗 API Endpoints

The following are the main API endpoints used by the frontend.

| HTTP Method | API Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve products |
| GET | `/api/cart-items?expand=product` | Retrieve cart items |
| POST | `/api/cart-items` | Add product to cart |
| GET | `/api/delivery-options` | Retrieve delivery options |
| GET | `/api/payment-summary` | Retrieve payment summary |
| GET | `/api/orders?expand=products` | Retrieve customer orders |

Additional endpoints depend on the backend implementation.

## 🔄 Frontend Integration

The backend communicates with the React frontend using REST APIs.

**Frontend Repository:** https://github.com/Akhil-Sheelam/Ecommerce-project

**Backend API:** https://ecommerce-backend-rh36.onrender.com

## 🚀 Deployment

The backend is deployed using **Render Web Services**.

The backend runs as a web service and provides API endpoints to the frontend application.

## 🔐 Environment Variables

Do not upload `.env` files containing database credentials, passwords or API secrets to GitHub.

Add `.env` to `.gitignore`.

## 👨‍💻 Developer

**Akhil Sheelam**

GitHub: [Akhil-Sheelam](https://github.com/Akhil-Sheelam)

---

<p align="center">
  Made with ❤️ using Node.js
</p>

<p align="center">
  <b>ShopEasy – E-commerce Backend API</b>
</p>
