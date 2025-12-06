# SnapBite - Full Stack Application

A complete full-stack application with Next.js frontend and Node.js/Express backend with MongoDB.

## Project Structure

```
snapBite/
├── backend/          # Node.js + Express + TypeScript + MongoDB
│   ├── src/
│   │   ├── config/      # Database configuration
│   │   ├── controllers/ # Route controllers
│   │   ├── models/      # Mongoose models
│   │   ├── routes/      # API routes
│   │   ├── services/    # Business logic
│   │   ├── middlewares/ # Auth, role, error middlewares
│   │   └── server.ts    # Express server
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/         # Next.js 14 App Router
    ├── app/          # App router pages
    ├── components/   # React components
    ├── lib/          # Utilities and API client
    ├── middleware.ts # Global route guard
    ├── package.json
    └── tsconfig.json
```

## Features

- ✅ JWT Authentication with access & refresh tokens
- ✅ Role-Based Access Control (RBAC)
- ✅ 5 User Roles: Customer, Creator, Restaurant Owner, Delivery Partner, Admin
- ✅ Protected Routes with Middleware
- ✅ Role-based Dashboard Redirects
- ✅ HTTP-only Cookies for Token Storage
- ✅ MongoDB with Mongoose
- ✅ TypeScript for both Frontend & Backend
- ✅ Modern UI with Tailwind CSS

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/snapbite
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
```

4. Make sure MongoDB is running on your system

5. Start the backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/:id` - Get user by ID (protected)
- `PUT /api/users/update-role` - Update user role (admin only)

## User Roles & Routes

- **Customer** → `/customer/dashboard`
- **Creator** → `/creator/dashboard`
- **Restaurant Owner** → `/restaurant/dashboard`
- **Delivery Partner** → `/delivery/dashboard`
- **Admin** → `/admin/dashboard` (if implemented)

## Authentication Flow

1. User registers/logs in → Backend returns JWT tokens
2. Tokens stored in HTTP-only cookies
3. Frontend middleware checks for token on protected routes
4. RoleGuard component validates user role and redirects accordingly
5. Axios client automatically includes token in Authorization header

## Technologies Used

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- cookie-parser
- cors

### Frontend
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Axios
- cookies-next

## Development

- Backend runs on port 5000
- Frontend runs on port 3000
- CORS is configured to allow frontend requests
- Cookies are set with `sameSite: 'lax'` for development

## Production Notes

- Change JWT secrets in production
- Set `secure: true` for cookies in production
- Configure proper CORS origins
- Use environment variables for all sensitive data


