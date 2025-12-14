<<<<<<< HEAD
# Sweet Shop Management System

A modern, full-stack web application for managing a sweet shop with user authentication, inventory management, and an intuitive admin panel.

![Sweet Shop System](https://img.shields.io/badge/Stack-MERN-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🎯 Features

### For Customers
- 🔐 **User Authentication** - Secure registration and login with JWT
- 🍬 **Browse Sweets** - View all available sweets with beautiful card layouts
- 🔍 **Search & Filter** - Find sweets by name or category
- 🛒 **Purchase** - Buy sweets with real-time inventory updates
- 📱 **Responsive Design** - Works seamlessly on all devices

### For Administrators
- 👑 **Auto Admin** - First registered user becomes admin automatically
- ➕ **Add Sweets** - Create new products with details
- ✏️ **Edit Sweets** - Update product information
- 🗑️ **Delete Sweets** - Remove products from inventory
- 📦 **Restock** - Increase inventory quantities
- 📊 **Dashboard** - View statistics and manage inventory

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **Bcrypt.js** - Password hashing

### Frontend
- **React** - UI library
- **Material-UI** - Component library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Vite** - Build tool
- **React Toastify** - Notifications

## 📋 Prerequisites

Before running this application, make sure you have:
- **Node.js** (v14 or higher)
- **MongoDB** (running locally or MongoDB Atlas connection)
- **npm** or **yarn**

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Sweet_Shop_Management_System
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
PORT=8000
MONGODB_URI=mongodb://localhost:27017/sweet_shop
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Start MongoDB
Make sure MongoDB is running:
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas by updating MONGODB_URI in .env
```

### 5. Run the Application

**Start Backend (Terminal 1)**
```bash
cd backend
npm start
```
Backend will run on `http://localhost:8000`

**Start Frontend (Terminal 2)**
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173` or `http://localhost:5174`

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "username": "john_doe",
    "email": "john@example.com",
    "role": "customer"
  },
  "message": "First user registered as admin"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Sweet Endpoints

#### Get All Sweets (Public)
```http
GET /api/sweets
```

#### Search Sweets (Public)
```http
GET /api/sweets/search?name=chocolate&category=Chocolates&minPrice=1&maxPrice=10
```

#### Add Sweet (Admin Only)
```http
POST /api/sweets
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "name": "Dark Chocolate",
  "category": "Chocolates",
  "description": "Rich dark chocolate bar",
  "price": 2.99,
  "quantity": 100
}
```

#### Update Sweet (Admin Only)
```http
PUT /api/sweets/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "name": "Updated Name",
  "price": 3.99
}
```

#### Delete Sweet (Admin Only)
```http
DELETE /api/sweets/:id
Authorization: Bearer <jwt_token>
```

#### Purchase Sweet (Authenticated)
```http
POST /api/sweets/:id/purchase
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "quantity": 2
}
```

#### Restock Sweet (Admin Only)
```http
POST /api/sweets/:id/restock
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "quantity": 50
}
```

## 🎨 Application Screenshots

### Login Page
Beautiful gradient design with secure authentication

### Dashboard
Grid view of all sweets with search and filter capabilities

### Admin Panel
Comprehensive inventory management with statistics

## 👤 Default Admin User

The **first user to register** automatically becomes an administrator. This user will have access to:
- Admin Dashboard
- Add/Edit/Delete sweets
- Restock functionality
- Full inventory control

## 📁 Project Structure

```
Sweet_Shop_Management_System/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── sweetController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Sweet.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── sweets.js
│   │   └── server.js
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Layout.jsx
    │   │   ├── PrivateRoute.jsx
    │   │   ├── SweetForm.jsx
    │   │   └── SweetList.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── AdminDashboard.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## 🔐 Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - Bcrypt with 12 salt rounds
- **Protected Routes** - Middleware validation
- **Role-based Access** - Admin-only endpoints
- **CORS** - Cross-origin resource sharing
- **Helmet** - HTTP security headers

## 🎯 Categories Available

- Chocolates
- Candies
- Pastries
- Cookies
- Desserts
- Traditional

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod

# Or check your MONGODB_URI in .env
```

### Port Already in Use
```bash
# Change PORT in backend/.env
PORT=3000

# Frontend will automatically use next available port
```

### Module Not Found
```bash
# Reinstall dependencies
cd backend && npm install
cd ../frontend && npm install
```

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

Built with ❤️ using the MERN stack

## 🙏 Acknowledgments

- Material-UI for the beautiful components
- React community for excellent documentation
- MongoDB for the flexible database solution
=======
# Sweet_Shop_Management
>>>>>>> 6d3445e62787ada40934d91f3543f572fd7d5a3a
