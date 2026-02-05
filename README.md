# Frontend Authentication Task – Next.js

This is a frontend authentication task built with **Next.js (App Router)** and integrated with the provided backend APIs.

---

## 🚀 Tech Stack
- Next.js (App Router)
- React
- Axios
- Bootstrap / CSS
- LocalStorage for token handling

---

## ✅ Features
- Register
  - Name
  - Email
  - Mobile number
  - Country code
  - Password & confirmation

- Login
  - Email
  - Password

- Verify Account
  - Verification code input

- Authentication Flow
  - JWT token stored in `localStorage`
  - Axios interceptor for Authorization header
  - Protected dashboard
  - User data fetched from API

- Responsive UI (Desktop & Mobile)

---

## 🔗 API Integration
The frontend is integrated based on the provided Postman collection.

### Endpoints Used
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/verify-email`
- `GET /auth/user-data`
- `POST /auth/logout`

Axios is configured with:
- Global `baseURL`
- Automatic Bearer token injection via interceptors

---

## 🌍 Environment Variables
Create a `.env.local` file in the project root and add:

