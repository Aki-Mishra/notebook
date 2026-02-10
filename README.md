# 📓 Scalable Full-Stack Notebook Application

A high-performance, secure, and responsive web application built using the **MERN stack** (MongoDB, Express, Next.js, Node.js). The application provides JWT-based authentication, a personalized user dashboard, and complete CRUD functionality for managing notes.

---

## 🌟 Core Features

### ✅ Frontend (Next.js & TailwindCSS)

* Modern, clean UI with sidebar-based dashboard navigation
* Dynamic search bar with real-time note filtering
* Full CRUD interface with clear Create and Edit modes
* Fully responsive design for Desktop, Tablet, and Mobile
* Protected routes to restrict unauthorized access

### ✅ Backend (Node.js & Express)

* Secure authentication using JSON Web Tokens (JWT)
* MVC architecture (Models, Controllers, Routes)
* Password hashing using bcryptjs
* Middleware-protected API endpoints
* User profile fetch and update functionality

---

## 🛠️ Tech Stack

| Layer          | Technology                                   |
| -------------- | -------------------------------------------- |
| Frontend       | Next.js 14, TailwindCSS, Lucide-React, Axios |
| Backend        | Node.js, Express.js                          |
| Database       | MongoDB (Mongoose)                           |
| Authentication | JWT, bcryptjs                                |

---

## 🚀 Getting Started

### 1. Prerequisites

* Node.js v18 or higher
* MongoDB (MongoDB Atlas recommended)

---

### 2. Backend Installation

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
```

Start the backend server:

```bash
npm start
```

---

### 3. Frontend Installation

```bash
cd ../client
npm install
npm run dev
```

Open the application in the browser:

```
http://localhost:3000
```

---

## 📡 API Documentation

### 🔐 Authentication Endpoints

* `POST /api/auth/register` – Register a new user
* `POST /api/auth/login` – Authenticate user and return JWT
* `GET /api/auth/profile` – Fetch logged-in user details (Protected)
* `PUT /api/auth/profile` – Update user profile (Protected)

### 📝 Notes Endpoints

* `GET /api/notes` – Fetch all notes of logged-in user (Protected)
* `POST /api/notes` – Create a new note (Protected)
* `PUT /api/notes/:id` – Update a note by ID (Protected)
* `DELETE /api/notes/:id` – Delete a note by ID (Protected)

---

## 📈 Scalability & Production Readiness

The following enhancements are planned or recommended for production-level scalability:

* **State Management**: Use TanStack Query (React Query) for efficient server-state caching
* **Global State**: Upgrade from Context API to Redux Toolkit for complex state handling
* **Database Optimization**: Add MongoDB indexes on `userId` and `title` fields for faster queries
* **Security Hardening**:

  * CORS whitelisting
  * Helmet.js for HTTP header security
  * Express-Rate-Limit to prevent brute-force and DDoS attacks
* **Deployment**:

  * Docker containerization
  * CI/CD pipelines
  * Deployment on AWS, Vercel, or similar platforms

---

## ✅ Conclusion

This notebook application is designed with scalability, security, and performance in mind. The modular architecture and modern tech stack make it suitable for both academic evaluation and real-world production use.
