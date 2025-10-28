# Mini Subscription System

A full-stack subscription management system built with Node.js, Express, MongoDB, React, and TypeScript.

## Features

- JWT Authentication
- Subscription Plan Management
- User Subscription Management
- Active/Expired Status Tracking
- Responsive Dashboard UI

## Tech Stack

### Backend

- Node.js + Express
- MongoDB + Mongoose
- TypeScript
- JWT Authentication

### Frontend

- React + Vite
- TypeScript
- TanStack Query
- Tailwind CSS
- React Router DOM

## Getting Started

### Prerequisites

- Node.js
- MongoDB
- npm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. Set up environment variables:

Create a `.env` file in the backend directory with:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/subscription-system
JWT_SECRET=your_jwt_secret_key_here
```

### Running the Application

1. Start the backend server:

```bash
cd backend
npm run dev
```

2. Start the frontend development server:

```bash
cd frontend
npm run dev
```

3. Open http://localhost:5173 in your browser

### Demo Credentials

```
Email: demo@example.com
Password: demo123
```

## API Endpoints

### Authentication

- POST /auth/login - Login with demo credentials

### Subscriptions

- POST /api/subscriptions - Create subscription plan
- POST /api/users/:id/subscribe - Subscribe user to a plan
- GET /api/users/:id/subscription - Get user's subscription details

## License

MIT
