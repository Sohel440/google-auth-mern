# 🔐 Google Authentication (Manual OAuth 2.0)

This project implements **Google Sign-In using OAuth 2.0 Authorization Code Flow** with a **React frontend** and **Node.js + Express backend**, without using Passport.js. The backend issues its own JWT after successful Google authentication.

---

## 🧰 Tech Stack

### Frontend

* React
* Vite
* `@react-oauth/google`
* Axios
* Tailwind CSS (UI)

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* `googleapis`
* Axios
* JSON Web Token (JWT)
* dotenv

---

## 📌 Authentication Flow Overview

1. User clicks **Login with Google** on frontend
2. Google returns an **authorization code**
3. Frontend sends the code to backend
4. Backend exchanges code for tokens using Google OAuth
5. Backend fetches user profile from Google
6. User is saved / found in database
7. Backend generates its own JWT
8. JWT is returned to frontend

---

## 🔑 Step-by-Step Implementation

---

## 1️⃣ Google Cloud Setup

1. Go to **Google Cloud Console**
2. Create a new project
3. Enable:

   * Google Identity Services
4. Create **OAuth 2.0 Client ID**

   * Application type: Web Application
5. Save:

   * Client ID
   * Client Secret

---

## 2️⃣ Environment Variables (.env)

```env
PORT=8000
DB_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/Google_auth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
JWT_SECRET=your_jwt_secret
```

---

## 3️⃣ Backend Setup

### 📂 Database Connection (`model/db.js`)

* Uses Mongoose
* Loads MongoDB URI from `.env`
* Establishes DB connection on server start

---

### 📂 Google OAuth Configuration (`utils/googleConfig.js`)

* Uses `googleapis`
* Creates OAuth2 client using:

  * Client ID
  * Client Secret
  * Redirect URI: `postmessage`

---

### 📂 Google Login Controller (`controllers/user.controller.js`)

**Logic:**

1. Extract `code` from request query
2. Exchange code for tokens using `oauth2Client.getToken()`
3. Call Google OpenID endpoint to fetch user info
4. Return user profile data

Google UserInfo Endpoint:

```
https://openidconnect.googleapis.com/v1/userinfo
```

---

### 📂 Auth Route (`routes/user.route.js`)

```js
GET /auth/google
```

* Accepts authorization code
* Calls `googleLogin` controller

---

## 4️⃣ Frontend Setup

### 📂 Google OAuth Provider

Wrap the app with `GoogleOAuthProvider` using Client ID

---

### 📂 Login Component (`Login.jsx`)

* Uses `useGoogleLogin`
* Uses `flow: "auth-code"`
* Receives authorization code
* Sends code to backend via Axios

---

## 5️⃣ Security Decisions

* Used **Authorization Code Flow** (recommended)
* No Google tokens stored in frontend
* Secrets kept on backend only
* Backend issues its own JWT
---

## 📚 Official Documentation Used

* Google OAuth 2.0 (Web Server)

  * [https://developers.google.com/identity/protocols/oauth2/web-server](https://developers.google.com/identity/protocols/oauth2/web-server)

* OpenID Connect

  * [https://developers.google.com/identity/openid-connect/openid-connect](https://developers.google.com/identity/openid-connect/openid-connect)

* Google Auth Library (Node.js)

  * [https://github.com/googleapis/google-auth-library-nodejs](https://github.com/googleapis/google-auth-library-nodejs)

* React OAuth Google

  * [https://www.npmjs.com/package/@react-oauth/google](https://www.npmjs.com/package/@react-oauth/google)

* JWT

  * [https://jwt.io/introduction](https://jwt.io/introduction)

---

## ✅ Summary

* Google handles **identity verification**
* Backend handles **authorization & JWT**
* Secure, scalable, and interview-ready implementation

---

## 🚀 Future Improvements

* Refresh token handling
* Role-based access control
* Google account linking
* Production-grade error handling
