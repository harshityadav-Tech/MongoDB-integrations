# 🚀 MongoDB Integrations using Node.js, Express.js & Mongoose

A beginner-friendly backend project demonstrating how to integrate **MongoDB Atlas** with **Node.js** and **Express.js** using **Mongoose**. This project implements a REST API for user creation with schema validation and database connectivity.

---

## 📌 Project Overview

This project demonstrates:

- Connecting a Node.js application to MongoDB Atlas
- Creating a REST API using Express.js
- Using Mongoose for schema modeling
- Environment variable configuration with dotenv
- User creation API
- Validation using Mongoose
- Unique email constraint
- Error handling
- Testing APIs using Postman

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- Postman

---

## 📂 Project Structure

```
MongoDB-Integrations/
│
├── controller/
│   └── userController.js
│
├── models/
│   └── User.js
│
├── routes/
│   └── userRoute.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── .env (Not Included)
└── README.md
```

---

## ✨ Features

- MongoDB Atlas Integration
- Express Server Setup
- REST API Development
- Mongoose Schema
- User Model
- Email Validation
- Password Validation
- Unique Email Constraint
- Environment Variables
- API Testing using Postman
- Error Handling

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/MongoDB-Integrations.git
```

---

## 2. Navigate to Project

```bash
cd MongoDB-Integrations
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Create .env file

Create a `.env` file in the project root.

```env
MONGODB_URL=YOUR_MONGODB_CONNECTION_STRING
```

Example

```env
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/myproject?retryWrites=true&w=majority
```

---

## 5. Start the Server

```bash
node server.js
```

Expected Output

```
DB Connected Successfully
Server Started
```

---

# 📌 API Endpoint

## Create User

**POST**

```
http://localhost:3000/user/add-user
```

### Request Body

```json
{
    "name":"Harshit Yadav",
    "email":"harshit@example.com",
    "password":"harshit123"
}
```

---

### Success Response

```json
{
    "_id":"...",
    "name":"Harshit Yadav",
    "email":"harshit@example.com",
    "password":"harshit123",
    "role":"user",
    "isActive":true,
    "createdAt":"...",
    "__v":0
}
```

---

## Validation

This project validates:

- Name is required
- Minimum name length = 3
- Email is required
- Email must be unique
- Password is required
- Minimum password length = 6

---

## Common Errors

### Duplicate Email

```
E11000 duplicate key error
```

Occurs when an email already exists in the database.

---

### MongoDB Connection Error

```
MongoNetworkError
```

Check:

- MongoDB URI
- Internet connection
- Atlas IP Access List

---

### Unauthorized Error

```
not authorized on admin
```

Solution:

- Add the correct database name in the connection string.
- Ensure the database user has read/write access.

---

## Dependencies

- express
- mongoose
- dotenv

---

## Learning Outcomes

Through this project, I learned:

- Backend development using Node.js
- Express.js routing
- MongoDB Atlas setup
- Mongoose schema creation
- Environment variables
- REST API development
- CRUD API fundamentals
- API testing with Postman
- Error handling
- Git & GitHub workflow

---

## Future Improvements

- Password Hashing (bcrypt)
- JWT Authentication
- Login API
- Get All Users API
- Get User by ID API
- Update User API
- Delete User API
- Authentication Middleware
- Role-based Authorization
- Input Validation using express-validator
- Swagger API Documentation

---

## Author

**Harshit Yadav**

B.Tech Artificial Intelligence & Machine Learning

Passionate about Backend Development, Full Stack Development, AI, and Machine Learning.

---

## ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.
