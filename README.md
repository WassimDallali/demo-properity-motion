

# application built with React TypeScript, Express TypeScript, and MySQL.

## Features

- **Authentication**: Sign up and Sign in with JWT token stored in cookies
- **Landing Page**: Hero section with dashboard mockup
- **Dashboard**: Marketing and compliance metrics with donut charts, bookings table, and service status cards
- **Property Management**: 
  - List/Card view toggle for properties
  - Add new properties with comprehensive form
  - View property details with progress charts

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite
- React Router v6
- Axios
- React Icons
- CSS Modules

### Backend
- Express with TypeScript
- MySQL (via XAMPP)
- JWT authentication
- bcryptjs for password hashing
- cookie-parser for cookie management

## Prerequisites

- Node.js (v18 or higher)
- XAMPP (for MySQL)
- npm or yarn

## Setup Instructions

### 1. Database Setup

1. Start XAMPP and ensure MySQL is running
2. Open phpMyAdmin (http://localhost/phpmyadmin)
3. Import the `database/schema.sql` file to create the database and tables

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory by copying the example:

```bash
cp server/.env.example server/.env
```

Then edit `server/.env` with your configuration:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=property_motion
JWT_SECRET=your-secret-key-change-in-production
JWT_REFRESH_SECRET=your-refresh-secret-key-change-in-production
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

**Important**: Generate strong random secrets for production:
```bash
# Generate secrets using OpenSSL
openssl rand -base64 32
```

Start the backend server:

```bash
npm run dev
```

The server will run on http://localhost:5000

### 3. Frontend Setup

```bash
cd client
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will run on http://localhost:3000

## Default Credentials

You can register a new account or use the demo account:
- Email: `demo@property.com`
- Password: `password123`

## Project Structure

```
xentriix-demo/
├── client/                 # React TypeScript frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service functions
│   │   ├── context/       # React Context for auth
│   │   ├── types/         # TypeScript type definitions
│   │   └── styles/        # CSS files
│   └── package.json
├── server/                 # Express TypeScript backend
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── models/        # Database models/queries
│   │   ├── middleware/    # Auth middleware
│   │   ├── config/        # Database config
│   │   └── types/         # TypeScript types
│   └── package.json
├── database/               # SQL scripts
│   └── schema.sql
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Dashboard
- `GET /api/dashboard` - Get dashboard data (requires auth)

### Properties
- `GET /api/properties` - Get all properties (requires auth)
- `GET /api/properties/:id` - Get property by ID (requires auth)
- `POST /api/properties` - Create new property (requires auth)

## Notes

- JWT tokens are stored in HTTP-only cookies for security
- All property routes require authentication
- The application uses mock data for dashboard bookings and services
- Image upload is UI-only (no actual file upload implemented)

## Development

- Frontend: `cd client && npm run dev`
- Backend: `cd server && npm run dev`
- Build: `cd client && npm run build` (frontend), `cd server && npm run build` (backend)

