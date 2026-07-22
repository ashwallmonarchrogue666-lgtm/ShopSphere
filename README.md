<div align="center">

# 🛒 ShopSphere

### A Modern Full Stack E-Commerce Platform

Built with **React**, **Node.js**, **Express.js**, and **MySQL**

*Secure Authentication • Responsive UI • REST APIs • Admin Dashboard • Shopping Cart*

</div>

---

# 📖 Overview

ShopSphere is a full-stack e-commerce application designed to simulate a real-world online shopping experience. The project follows a modern client-server architecture, combining a responsive React frontend with a RESTful Express backend and a MySQL relational database.

The application provides secure authentication, product management, shopping cart functionality, order processing, and role-based administration while emphasizing clean architecture and maintainable code.

---

# ✨ Features

## 👤 Authentication

- User Registration
- Secure Login
- JWT Authentication
- Protected Routes
- Role-Based Authorization
- Logout

---

## 🛍 Product Management

- Browse Products
- Product Details
- Product Search
- Category Filtering
- Product Sorting
- Responsive Product Grid

---

## 🛒 Shopping Cart

- Add Products to Cart
- Update Quantity
- Remove Products
- Persistent Cart Data

---

## 📦 Order System

- Checkout Process
- Order Creation
- Order History
- Order Management

---

## 👨‍💼 Admin Features

- Product CRUD Operations
- Admin Dashboard
- Inventory Management

---

## 🔒 Security

- JWT Authentication
- Password Hashing
- Protected API Routes
- Role-Based Access Control

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- React Router

---

## Backend

- Node.js
- Express.js

---

## Database

- MySQL

---

## Tools

- Git
- GitHub
- Postman
- VS Code

---

# 🏗 Project Architecture

```
Client (React)

        │

 REST API (Express.js)

        │

Business Logic

        │

MySQL Database
```

---

# 📂 Project Structure

```
ShopSphere
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── hooks
│   │   ├── context
│   │   └── assets
│   └── package.json
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── config
│   ├── utils
│   ├── package.json
│   └── server.js
│
├── README.md
└── .gitignore
```

---

# 📸 Screenshots

> Screenshots will be added soon.

Suggested screenshots:

- Home Page
- Products Page
- Product Details
- Shopping Cart
- Checkout
- Login
- Register
- Admin Dashboard

---

# 🚀 Live Demo

> ⚠️ Live deployment is temporarily unavailable due to hosting limitations.

The complete source code is available in this repository and can be run locally using the setup instructions below.

---

# ⚙ Installation

## Clone the Repository

```bash
git clone https://github.com/ryanvrobinson/ShopSphere.git
```

---

## Navigate to the Project

```bash
cd ShopSphere
```

---

## Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## Install Backend Dependencies

```bash
cd ../backend
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=shopsphere

JWT_SECRET=your_secret_key
```

---

# ▶ Running the Project

## Start Backend

```bash
cd backend
npm start
```

---

## Start Frontend

```bash
cd frontend
npm run dev
```

Frontend:

```
http://localhost:5173
```

Backend:

```
http://localhost:5000
```

---

# 🔌 API Overview

## Authentication

- Register User
- Login User

---

## Products

- Get Products
- Get Product Details
- Search Products
- Filter Products
- Sort Products

---

## Cart

- Add Item
- Update Quantity
- Remove Item

---

## Orders

- Checkout
- Get Orders

---

## Admin

- Create Product
- Update Product
- Delete Product

---

# 🗄 Database

The project uses **MySQL** as its relational database.

Main tables include:

- Users
- Products
- Cart
- Orders
- Order Items

The schema is designed to support authentication, inventory management, shopping cart operations, and order processing.

---

# 🎯 Future Improvements

- Product Reviews & Ratings
- Wishlist
- Online Payment Gateway Integration
- Email Notifications
- Order Tracking
- Image Uploads
- Product Recommendations
- Admin Analytics
- Docker Support
- Cloud Deployment
- Unit & Integration Testing

---

# 📚 What I Learned

Developing ShopSphere strengthened my understanding of:

- Full Stack Development
- REST API Design
- JWT Authentication
- Backend Architecture
- Database Relationships
- CRUD Operations
- State Management
- Responsive UI Development
- Git & GitHub Workflow
- Debugging Complex Applications

---

# 🤝 Contributing

Contributions, suggestions, and feedback are always welcome.

Feel free to fork the repository, create an issue, or submit a pull request.

---

# 👨‍💻 Author

**Ryan Robinson**

Full Stack Developer

💼 LinkedIn

https://www.linkedin.com/in/ryan-varghese-robinson-072a77411

💻 GitHub

https://github.com/ryanvrobinson

---

## ⭐ If you found this project interesting, consider giving it a star!
