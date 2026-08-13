# OctoFit Tracker

A modern multi-tier fitness tracking application built with React 19 + Vite (frontend) and Node.js + Express + TypeScript (backend), with MongoDB for data persistence.

## Architecture

```
octofit-tracker/
├── frontend/          # React 19 + Vite SPA
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js (port: 5173)
│   └── index.html
└── backend/           # Node.js + Express + TypeScript
    ├── src/
    │   ├── config/    # Database configuration
    │   ├── scripts/   # Database seeding
    │   └── index.ts   # Express server entry point
    ├── package.json
    ├── tsconfig.json
    └── .env           (port: 8000, MongoDB: 27017)
```

## Ports

- **Frontend**: 5173 (React dev server via Vite)
- **Backend API**: 8000 (Express.js)
- **MongoDB**: 27017 (Default MongoDB port)

## Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB running locally or via Docker

## Installation

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
npm run dev
```

### Database Seeding
```bash
cd backend
npm run seed
```

## Development

### Start Frontend Dev Server
```bash
cd frontend
npm run dev
# Open http://localhost:5173
```

### Start Backend Dev Server
```bash
cd backend
npm run dev
# API available at http://localhost:8000
# Health check: http://localhost:8000/api/health
```

### Frontend will proxy API calls to backend
The frontend is configured to proxy `/api` requests to the backend on port 8000.

## Available Scripts

### Frontend
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `npm run dev` - Start dev server with hot-reload (tsx)
- `npm run build` - Build TypeScript to JavaScript
- `npm run start` - Run production build
- `npm run seed` - Seed database with test data
- `npm run lint` - Run ESLint

## Technologies

### Frontend
- React 19
- Vite 5
- Oxlint

### Backend
- Node.js
- Express.js
- TypeScript 5
- Mongoose (MongoDB ODM)
- CORS

## Environment Variables

### Backend (.env)
```
PORT=8000
MONGODB_URI=mongodb://localhost:27017/octofit_db
NODE_ENV=development
```

## API Base URL Behavior

The backend builds its base URL from the environment:

- If `CODESPACE_NAME` is set: `https://$CODESPACE_NAME-8000.app.github.dev`
- If `CODESPACE_NAME` is not set: `http://localhost:8000`

This value is exposed by `GET /api/health` as `baseUrl`.

## Features

- Modern SPA with React 19
- RESTful API with Express
- MongoDB integration via Mongoose
- TypeScript for type safety
- Hot-module reloading in development
- CORS-enabled for cross-origin requests
- Database seeding script for test data

## Next Steps

1. Define MongoDB schemas and models
2. Implement API routes and controllers
3. Build React components and pages
4. Add authentication and authorization
5. Implement real-time features if needed
