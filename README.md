# Real-Time Delivery Tracker - Interview Project

## Overview
You'll be working on a real-time delivery tracking system that shows live updates of delivery locations and statuses. The project is 70% complete - your job is to implement the real-time features using WebSockets (Socket.IO).

## What's Already Built
- Backend API with Express and SQLite
- Frontend UI with React and Leaflet maps
- Database models and CRUD operations
- Basic routing and components
- Docker setup for easy deployment

## What You Need to Build
You'll implement real-time features so that when one user updates a delivery, all other users see the changes instantly without refreshing the page.

## Tech Stack
- **Backend:** Node.js, Express, Socket.IO, SQLite
- **Frontend:** React, Socket.IO Client, React Leaflet
- **Maps:** OpenStreetMap via Leaflet

## Quick Start

### Option 1: Docker (Recommended)
```bash
# Copy environment file
cd backend && cp .env.example .env && cd ..

# Start everything with Docker
./docker-start.sh

# Seed the database
docker-compose exec backend npm run seed
```

### Option 2: Local Development
```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev

# Frontend (in another terminal)
cd frontend
npm install
npm run dev
```

## Access the Application
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3001

## Your Tasks
See [TASKS.md](./TASKS.md) for detailed implementation tasks.

## Project Structure
```
candidate/
├── backend/
│   ├── src/
│   │   ├── server.js       # Main server (has TODOs)
│   │   └── database.js     # Database helpers
│   └── seeds/
│       └── seed.js         # Sample data
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── DeliveriesPage.jsx  # List view (has TODOs)
│   │   │   └── LiveMapPage.jsx     # Map view (has TODOs)
│   │   ├── components/
│   │   └── services/
│   │       ├── api.js              # REST API calls
│   │       └── socket.js           # Socket.IO (has TODOs)
│   └── public/
└── docker-compose.yml
```

## Testing Your Implementation
1. Open the app in two browser windows side by side
2. In window 1: Update a delivery status
3. In window 2: You should see the update appear instantly
4. Try the same with location updates on the map

## Tips
- Look for `TODO` comments in the code
- Socket.IO documentation: https://socket.io/docs/v4/
- Start with the backend WebSocket handlers
- Then connect the frontend
- Test frequently with multiple browser windows

## Need Help?
- Check the Socket.IO docs
- Review the existing REST API code for patterns
- Ask clarifying questions!

Good luck!
