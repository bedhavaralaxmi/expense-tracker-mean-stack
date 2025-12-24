# ExpensesApp

A full-stack Expense Tracker web application that allows users to securely register, login, and manage their personal expenses.  
Each user can view and manage only their own expenses.


#  Features

- User Registration & Login (JWT Authentication)
- Secure Password Hashing using bcrypt
- User-wise Expense Management
- Add / View / Delete Expenses
- Protected Routes using Auth Guards
- Responsive UI
- RESTful APIs


# Tech Stack

# Frontend
- Angular (Standalone Components)
- HTML, CSS
- RxJS
- Angular Router

# Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (JSON Web Tokens)
- bcrypt


# Authentication Flow

- Users register with email, username, and password
- Passwords are hashed before storing in the database
- JWT token is generated on login
- Protected APIs require valid JWT token
- Expenses are linked to the logged-in user

# Installation & Setup

# Backend

cd backend
npm install
node server.js


# FRONTEND
cd frontend
npm install
ng serve

# Project Status

Core features completed
Future enhancements planned (charts, analytics, budgets)

# Author
Varalaxmi Bedha
(MEAN Stack / Full Stack Developer)