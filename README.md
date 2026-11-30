# 🍽️ Mealora - Food Delivery Platform

A full-stack food delivery platform built using the MERN stack, featuring role-based dashboards, real-time order tracking, live delivery location updates, and secure online payments.

🌐 **Live Demo:** [Mealora](https://mealora-food-delivery.onrender.com/)

---

## 📸 Screenshots

### 1. Customer Dashboard

![Customer Dashboard](./frontend/src/assets/customer-dashboard.png)

### 2. Restaurant Owner Dashboard

![Restaurant Owner Dashboard](./frontend//src/assets/owner-dashboard.png)

### 3. Live Order Tracking

![Live Order Tracking](./frontend/src/assets/order-tracking.png)

---

## 🚀 Overview

Mealora is a full-stack food delivery application designed to connect customers, restaurant owners, and delivery partners through a single platform.

Customers can explore restaurants, browse food items, place orders, make payments, and track their deliveries. Restaurant owners can manage their restaurants, food menus, and incoming orders, while delivery partners can accept delivery assignments and update their live locations.

The application uses Socket.IO for real-time communication, JWT for authentication, and Razorpay for online payment processing.

---

## ✨ Features

### 👤 Customer Features

- User registration and login.
- Google authentication.
- Browse restaurants and food items based on city.
- Search food items by name and category.
- Filter food items by category.
- Add food items to cart.
- Manage delivery addresses using an interactive map.
- Place orders using Cash on Delivery or online payment.
- View order history and order details.
- Track delivery partners in real time.
- Rate food items.

### 🏪 Restaurant Owner Features

- Dedicated restaurant owner dashboard.
- Create and update restaurant details.
- Add, edit, and delete food items.
- Manage food categories and prices.
- Receive new order notifications in real time.
- View and update order preparation status.

### 🛵 Delivery Partner Features

- Dedicated delivery partner dashboard.
- Receive available delivery assignments.
- Accept delivery requests.
- View current delivery information.
- Share live location updates.
- Navigate deliveries using an interactive map.
- Verify deliveries using OTP.
- View delivery statistics and earnings information.

### ⚡ Additional Features

- Role-based access for customers, restaurant owners, and delivery partners.
- JWT-based authentication using HTTP-only cookies.
- Password hashing using bcryptjs.
- Real-time communication using Socket.IO.
- Live delivery location updates using browser geolocation.
- Online payment integration using Razorpay.
- Image uploads using Cloudinary.
- OTP-based password reset through email.
- Responsive user interface.
- Interactive maps using React Leaflet and Geoapify.

---

## 🛠️ Tech Stack

### Frontend

- React.js 19
- Vite
- Tailwind CSS 4
- Redux Toolkit
- React Router DOM
- Axios
- Socket.IO Client
- React Leaflet
- Leaflet
- Recharts
- React Icons
- Firebase Authentication

### Backend

- Node.js
- Express.js 5
- MongoDB
- Mongoose
- Socket.IO
- JSON Web Token (JWT)
- bcryptjs
- Multer
- Cloudinary
- Nodemailer
- Razorpay
- Cookie Parser
- CORS

### External Services

- MongoDB Atlas
- Razorpay
- Cloudinary
- Firebase Authentication
- Geoapify
- OpenStreetMap

---

## 📂 Project Structure

```text
Mealora/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── auth.controllers.js
│   │   ├── item.controllers.js
│   │   ├── order.controllers.js
│   │   ├── shop.controllers.js
│   │   └── user.controllers.js
│   │
│   ├── middlewares/
│   │   ├── isAuth.js
│   │   └── multer.js
│   │
│   ├── models/
│   │   ├── deliveryAssignment.model.js
│   │   ├── item.model.js
│   │   ├── order.model.js
│   │   ├── rating.model.js
│   │   ├── shop.model.js
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── item.routes.js
│   │   ├── order.routes.js
│   │   ├── shop.routes.js
│   │   └── user.routes.js
│   │
│   ├── utils/
│   │   ├── cloudinary.js
│   │   ├── mail.js
│   │   └── token.js
│   │
│   ├── public/
│   ├── socketHandler.js
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── App.jsx
│   │   ├── category.js
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── socket.js
│   │
│   ├── firebase.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   └── screenshots/
│       ├── customer-dashboard.png
│       ├── owner-dashboard.png
│       └── order-tracking.png
│
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run Mealora locally.

### Prerequisites

Make sure you have the following installed:

- Node.js (18 or later)
- npm
- MongoDB Atlas account or local MongoDB installation
- Git

You will also need API credentials for the external services used by the application.

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate into the project directory:

```bash
cd Mealora
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=5000

MONGODB_URL=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

EMAIL=your_email_address
PASS=your_email_app_password

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_FIREBASE_APIKEY=your_firebase_api_key

VITE_GEOAPIKEY=your_geoapify_api_key

VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

### 4. Configure Application URLs

For local development, update the backend URL in:

- `frontend/src/App.jsx`
- `frontend/src/socket.js`

Set the backend URL to:

```text
http://localhost:5000
```

Also ensure that the backend CORS and Socket.IO configurations allow the frontend origin:

```text
http://localhost:5173
```

**Note:** The frontend currently uses the deployed backend URL by default. Update it for local development if required.

---

## 🔐 Environment Variables

Mealora requires API credentials and service configurations to work correctly.

### Backend Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGODB_URL` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |
| `EMAIL` | Email address used for sending OTPs |
| `PASS` | Email app password |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `RAZORPAY_KEY_ID` | Razorpay backend key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay backend secret |

### Frontend Environment Variables

| Variable | Description |
|---|---|
| `VITE_FIREBASE_APIKEY` | Firebase API key |
| `VITE_GEOAPIKEY` | Geoapify API key |
| `VITE_RAZORPAY_KEY_ID` | Razorpay frontend key ID |

### External Service Configuration

- **MongoDB:** Configure your MongoDB connection string.
- **Firebase:** Configure your Firebase project and authentication settings.
- **Cloudinary:** Add your Cloudinary credentials for image uploads.
- **Razorpay:** Configure your Razorpay API keys for online payments.
- **Geoapify:** Configure your API key for location and map-related services.
- **Nodemailer:** Configure your email credentials for OTP delivery.

**Important Security Notes:**

- Never commit actual `.env` files to GitHub.
- Never expose private API keys or payment secrets.
- Keep frontend and backend environment variables in their respective directories.
- Only expose frontend credentials that are intended to be public browser configuration values.

---

## 🔄 Real-Time Functionality

Mealora uses Socket.IO to enable real-time communication between customers, restaurant owners, and delivery partners.

### Live Location Tracking

- Delivery partners share their current geographical coordinates using browser geolocation.
- Location updates are sent to the backend through Socket.IO.
- The backend handles real-time location communication.
- Customers can view the delivery partner's location on an interactive map.

### Real-Time Order Notifications

- Restaurant owners receive notifications when customers place new orders.
- Delivery partners receive available delivery assignments.
- Delivery partners can accept delivery requests through their dashboard.
- Order updates are communicated through real-time events.

### Interactive Maps

Mealora integrates React Leaflet, Leaflet, Geoapify, and OpenStreetMap to provide map-based location functionality.

---

## 💳 Payment Integration

Mealora integrates Razorpay to support online payments.

### Cash on Delivery (COD)

Customers can place orders and pay when their food is delivered.

### Online Payment

Customers can make payments through Razorpay Checkout.

The backend verifies Razorpay payment details before marking an online order as paid.

---

## 🔒 Authentication and Security

Mealora implements authentication and security features to protect user accounts and application resources.

- JWT-based authentication.
- HTTP-only cookies for storing authentication tokens.
- Password hashing using bcryptjs.
- Protected backend API routes.
- Role-based access for different user types.
- Google authentication using Firebase.
- OTP verification for password reset.
- Environment variables for sensitive configuration.

---

## 📡 API Routes

The backend exposes the following API route groups:

| Route | Description |
|---|---|
| `/api/auth` | User registration, login, logout, Google authentication and password reset |
| `/api/user` | User information and location management |
| `/api/shop` | Restaurant creation, updating and retrieval |
| `/api/item` | Food item management, searching and ratings |
| `/api/order` | Order placement, payments, assignments and delivery management |

---

## 🚀 Future Improvements

Some planned improvements for Mealora include:

- Advanced order analytics and reporting.
- Enhanced restaurant discovery and filtering.
- Improved delivery route optimization.
- Push notifications.
- More advanced order management features.
- Performance improvements.
- Additional automated testing.

---

## 👨‍💻 Author

**Vishal Kumar**

- GitHub: [Your GitHub Profile](https://github.com/YOUR_GITHUB_USERNAME)

---

## ⭐ Support

If you find this project interesting, consider giving it a ⭐ on GitHub.

Your support is appreciated!

---

<p align="center">
  Built with ❤️ using the MERN Stack.
</p>