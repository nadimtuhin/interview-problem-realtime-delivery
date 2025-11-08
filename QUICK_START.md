# Quick Start Guide

## 5-Minute Setup

### 1. Start with Docker (Easiest)
```bash
# Make scripts executable
chmod +x docker-start.sh docker-stop.sh

# Start everything
./docker-start.sh

# Wait for services to start (30 seconds), then seed database
docker-compose exec backend npm run seed
```

### 2. Open the App
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

You should see a delivery tracker with a list of 5 sample deliveries!

### 3. Test Real-Time Updates
1. Open http://localhost:5173 in TWO browser windows
2. Click "Update Status" on a delivery in window 1
3. Change the status
4. Watch it update in window 2 (once you implement the WebSocket code!)

---

## Manual Setup (No Docker)

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

### Frontend (New Terminal)
```bash
cd frontend
npm install
npm run dev
```

---

## Verify Everything Works

### Check Backend
```bash
curl http://localhost:3001/api/deliveries
```
Should return JSON array of deliveries.

### Check Frontend
Open http://localhost:5173 - you should see the delivery list.

### Check WebSocket (After Implementation)
Open browser console, you should see:
```
Connected to server
```

---

## Common Issues

### Port Already in Use
```bash
# Stop existing services
./docker-stop.sh

# Or kill processes manually
lsof -ti:3001 | xargs kill
lsof -ti:5173 | xargs kill
```

### Database Not Seeded
```bash
# With Docker
docker-compose exec backend npm run seed

# Without Docker
cd backend && npm run seed
```

### CORS Errors
Make sure backend .env has:
```
CORS_ORIGIN=http://localhost:5173
```

---

## File Structure Quick Reference

**Backend TODOs:**
- `backend/src/server.js` - Lines 45, 53, 61, 67

**Frontend TODOs:**
- `frontend/src/services/socket.js` - Line 6
- `frontend/src/pages/DeliveriesPage.jsx` - Line 21
- `frontend/src/pages/LiveMapPage.jsx` - Line 26

---

## Ready to Code?

See [TASKS.md](./TASKS.md) for detailed implementation tasks.

Good luck!
