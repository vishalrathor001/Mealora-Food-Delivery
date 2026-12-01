# Mealora - Food Delivery Platform

A full-stack food delivery application built with the MERN stack. Mealora connects customers, restaurant owners, and delivery partners through role-based dashboards, online payments, real-time order updates, and delivery tracking.

## Live Application

- Click here: https://mealora-food-delivery.onrender.com/


## Screenshots


### Customer Dashboard
![Customer Dashboard](frontend/docs/screenshots/customer-dashboard.png)

### Restaurant Owner Dashboard
![Restaurant Owner Dashboard](frontend/docs/screenshots/owner-dashboard.png)

### Live Order Tracking
![Live Order Tracking](frontend/docs/screenshots/order-tracking.png)

## Features

### Customer

- Register and sign in using email/password.
- Sign in with Google through Firebase Authentication.
- Browse restaurants and food items by city.
- Search food items by name and category.
- Browse restaurant menus and food categories.
- Add items to the cart and update quantities.
- Select a delivery address using an interactive map, address search, or current location.
- Place Cash on Delivery (COD) or Razorpay online-payment orders.
- View order history and order details.
- Track delivery status and delivery partner location in real time.
- Rate food items.
- Reset a forgotten password using an email OTP.

### Restaurant Owner

- Create and update a restaurant profile.
- Add, edit, and delete menu items.
- Set food categories, food type, prices, and images.
- View incoming orders.
- Update order preparation and delivery status.
- Receive real-time order and delivery-partner assignment events.

### Delivery Partner

- View available delivery assignments.
- Accept a delivery assignment.
- View the current delivery and customer address.
- Share live location updates.
- View delivery statistics.
- Complete delivery using an OTP sent to the customer's email.

### Platform

- Role-based user experience for customers, owners, and delivery partners.
- JWT authentication stored in HTTP-only cookies.
- Password hashing with bcryptjs.
- Real-time events using Socket.IO.
- MongoDB persistence using Mongoose.
- Image uploads using Cloudinary.
- Razorpay payment processing and server-side payment status lookup.
- Gmail API for password-reset and delivery-verification OTP emails.
- Encrypted Gmail refresh-token storage in MongoDB.
- Interactive maps using React Leaflet, Leaflet, Geoapify, and OpenStreetMap.
- Responsive React interface styled with Tailwind CSS.

## Technology Stack

### Frontend

- React 19
- Vite
- Tailwind CSS 4
- Redux Toolkit and React Redux
- React Router
- Axios
- Firebase Authentication
- Socket.IO Client
- React Leaflet and Leaflet
- Recharts
- React Icons
- React Spinners

### Backend

- Node.js
- Express 5
- MongoDB and Mongoose
- Socket.IO
- JSON Web Token (JWT)
- bcryptjs
- Multer
- Cloudinary
- Google APIs (`googleapis`) for Gmail API access
- Razorpay SDK
- cookie-parser
- CORS
- dotenv

### External Services

- MongoDB Atlas (or another MongoDB deployment)
- Firebase Authentication
- Cloudinary
- Razorpay
- Google Cloud Gmail API / OAuth 2.0
- Geoapify
- OpenStreetMap tile service
- Render hosting

## Project Structure

```text
Mealora/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── auth.controllers.js
│   │   ├── item.controllers.js
│   │   ├── order.controllers.js
│   │   ├── shop.controllers.js
│   │   └── user.controllers.js
│   ├── middlewares/
│   │   ├── isAuth.js
│   │   └── multer.js
│   ├── models/
│   │   ├── deliveryAssignment.model.js
│   │   ├── gmailToken.model.js
│   │   ├── item.model.js
│   │   ├── order.model.js
│   │   ├── rating.model.js
│   │   ├── shop.model.js
│   │   └── user.model.js
│   ├── public/
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── email.routes.js
│   │   ├── item.routes.js
│   │   ├── order.routes.js
│   │   ├── shop.routes.js
│   │   └── user.routes.js
│   ├── utils/
│   │   ├── cloudinary.js
│   │   ├── gmail.js
│   │   ├── mail.js
│   │   └── token.js
│   ├── socketHandler.js
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── docs/
│   │   └── screenshots/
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
│   ├── eslint.config.js
│   ├── firebase.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
└── README.md
```

## Prerequisites

- Node.js (use a current supported LTS release)
- npm
- MongoDB database (MongoDB Atlas is suitable)
- Git
- Accounts/API credentials for Firebase, Geoapify, Cloudinary, Razorpay, and Google Cloud Gmail API

## Local Installation

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Mealora
```

### 2. Configure and start the backend

```bash
cd backend
npm install
```

Create `backend/.env` with the following variables. Replace the placeholder values with your own credentials; do not commit this file.

```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_long_random_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

GMAIL_CLIENT_ID=your_google_oauth_client_id
GMAIL_CLIENT_SECRET=your_google_oauth_client_secret
GMAIL_REDIRECT_URI=http://localhost:5000/api/email/oauth2callback
GMAIL_REFRESH_TOKEN=your_initial_google_refresh_token
GMAIL_TOKEN_ENCRYPTION_KEY=your_private_encryption_secret
GMAIL_OAUTH_ADMIN_USERNAME=your_private_admin_username
GMAIL_OAUTH_ADMIN_PASSWORD=your_private_admin_password
```

Start the backend:

```bash
npm run dev
```

The local backend default is `http://localhost:5000`.

### 3. Configure and start the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_FIREBASE_APIKEY=your_firebase_web_api_key
VITE_GEOAPIKEY=your_geoapify_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Start the frontend:

```bash
npm run dev
```

Vite normally serves the application at `http://localhost:5173`.

### 4. Configure local backend URLs and CORS

The current frontend source uses the deployed backend URL directly in:

- `frontend/src/App.jsx` (`serverUrl`)
- `frontend/src/socket.js` (Socket.IO connection URL)

For local development, change both to `http://localhost:5000`. The backend's Express CORS and Socket.IO CORS allowlist in `backend/index.js` must also include `http://localhost:5173` (it is currently included).

### 5. Configure Google OAuth for Gmail

The backend Gmail authorization flow uses the redirect URI configured by `GMAIL_REDIRECT_URI`.

For local development, add this exact redirect URI to the Google Cloud OAuth client's authorized redirect URIs:

```text
http://localhost:5000/api/email/oauth2callback
```

The Gmail API must be enabled in the Google Cloud project, and the OAuth consent configuration must include the Gmail send scope used by the application:

```text
https://www.googleapis.com/auth/gmail.send
```

The initial `GMAIL_REFRESH_TOKEN` is used only when no encrypted Gmail token has yet been saved in MongoDB. After authorization, the application stores the refresh token encrypted in the `GmailToken` collection. Keep `GMAIL_TOKEN_ENCRYPTION_KEY` unchanged and backed up: changing it prevents the application from decrypting the stored token.

**Google OAuth testing-mode limitation:** If the OAuth consent screen is External and remains in Testing with Gmail scopes, Google refresh tokens can expire after seven days. Reauthorize using the protected endpoint when required:

```text
http://localhost:5000/api/email/oauth
```

For the deployed application, use:

```text
https://mealora-backend.onrender.com/api/email/oauth
```

The endpoint is protected by HTTP Basic Authentication using `GMAIL_OAUTH_ADMIN_USERNAME` and `GMAIL_OAUTH_ADMIN_PASSWORD`. Do not share these credentials.

## Environment Variables Reference

### Backend

| Variable | Purpose |
|---|---|
| `PORT` | HTTP server port; defaults to `5000` locally |
| `MONGODB_URL` | MongoDB connection string |
| `JWT_SECRET` | Signs and verifies authentication JWTs |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `RAZORPAY_KEY_ID` | Razorpay server key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay server secret |
| `GMAIL_CLIENT_ID` | Google OAuth client ID |
| `GMAIL_CLIENT_SECRET` | Google OAuth client secret |
| `GMAIL_REDIRECT_URI` | OAuth callback URL |
| `GMAIL_REFRESH_TOKEN` | Initial/fallback Gmail refresh token used for first database migration |
| `GMAIL_TOKEN_ENCRYPTION_KEY` | Secret used to derive the AES-256-GCM encryption key for the stored Gmail refresh token |
| `GMAIL_OAUTH_ADMIN_USERNAME` | Username protecting the Gmail authorization endpoint |
| `GMAIL_OAUTH_ADMIN_PASSWORD` | Password protecting the Gmail authorization endpoint |

### Frontend

| Variable | Purpose |
|---|---|
| `VITE_FIREBASE_APIKEY` | Firebase web API key used by Firebase Authentication |
| `VITE_GEOAPIKEY` | Geoapify key used for address search and reverse geocoding |
| `VITE_RAZORPAY_KEY_ID` | Public Razorpay key ID used by Checkout |

> Vite exposes variables prefixed with `VITE_` to browser code. Never put private API secrets, database credentials, JWT secrets, Gmail refresh tokens, or Razorpay secret keys in frontend environment variables.

## API Route Groups

| Base route | Purpose |
|---|---|
| `/api/auth` | Sign up, sign in, sign out, Google sign-in, and password-reset OTP flow |
| `/api/email` | Protected Gmail OAuth authorization and public Google OAuth callback |
| `/api/user` | Current-user information and location updates |
| `/api/shop` | Create/update a restaurant, fetch owner restaurant, and list restaurants by city |
| `/api/item` | Add/edit/delete items, item lookup/search, city/shop menus, and ratings |
| `/api/order` | Place orders, verify payments, list orders, update statuses, delivery assignments, and delivery OTP flow |

## Real-Time Communication

Mealora uses Socket.IO for live application events. The backend maintains socket identity and location information for connected users. The frontend connects to the backend Socket.IO server and emits the signed-in user's identity. Events support order notifications, status changes, delivery assignment updates, and delivery-partner location tracking.

## Order and Payment Flow

### Cash on Delivery

1. The customer submits the cart and delivery address.
2. The backend groups order items by restaurant and creates an order.
3. Restaurant owners are notified through Socket.IO when connected.
4. The owner updates the order status.
5. A delivery assignment is broadcast to nearby available delivery partners when the order moves to the delivery stage.
6. The delivery partner accepts the assignment and updates their location.
7. The customer receives a delivery OTP by email; the delivery partner enters it to complete delivery.

### Razorpay Online Payment

1. The customer starts checkout.
2. The backend creates a Razorpay order and a Mealora order record.
3. Razorpay Checkout collects payment details.
4. The frontend sends the Razorpay payment ID and Mealora order ID to the backend.
5. The backend fetches the payment from Razorpay and checks whether it is captured before marking the order as paid.

## Security and Production Readiness Notes

- Keep `.env` files out of Git and out of public project archives.
- Use strong, unique secrets for JWT signing, Gmail OAuth admin access, and Gmail token encryption.
- Keep the Gmail encryption key backed up and stable; losing it makes the stored Gmail refresh token unreadable.
- Use HTTPS for deployed authentication cookies and OAuth callbacks.
- The frontend currently prevents rapid repeated checkout clicks, but backend idempotency is still needed to guarantee duplicate-order prevention across retries, tabs, and network failures.
- Before production use, enforce role and resource ownership checks on order status updates, delivery OTP endpoints, order details, payment verification, and delivery assignment acceptance.
- Recalculate item prices, quantities, delivery fees, and totals on the server from trusted database records; do not trust the client's submitted total or item prices.
- Add request validation, rate limiting for authentication/OTP endpoints, upload file type/size validation, and automated tests.

## Available Scripts

### Backend (`backend/`)

```bash
npm run dev
```

Runs the API using Nodemon. The current backend `package.json` does not define a separate `start`, test, or lint script.

### Frontend (`frontend/`)

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

- `dev`: starts the Vite development server.
- `build`: creates a production frontend build.
- `lint`: runs ESLint.
- `preview`: previews the built frontend locally.

## Future Improvements

- Add backend authorization and resource-ownership enforcement for every protected operation.
- Implement server-side price calculation and order idempotency.
- Add automated unit, integration, and end-to-end tests.
- Add pagination and stronger search/filtering for restaurants and menu items.
- Improve monitoring, structured logging, and error handling.
- Move frontend backend URLs into environment-based configuration.
- Add production deployment scripts and health checks.

## Author

**Vishal Kumar**

- GitHub: https://github.com/vishalrathor001

## Support

If you find this project useful, consider giving the repository a star.

---

Built with love and care using the MERN stack.