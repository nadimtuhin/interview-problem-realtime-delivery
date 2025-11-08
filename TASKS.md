# Interview Tasks - 90 Minutes

## Overview
Implement real-time features using Socket.IO so that delivery updates appear instantly across all connected clients.

## Task 1: Backend WebSocket Handlers (30 minutes)

### Location
`backend/src/server.js`

### Requirements
1. **Implement location update endpoint** (PATCH `/api/deliveries/:id/location`)
   - Accept `lat` and `lng` in request body
   - Update delivery in database
   - Emit `delivery:locationUpdated` event to all clients
   - Return updated delivery

2. **Implement status update endpoint** (PATCH `/api/deliveries/:id/status`)
   - Accept `status` in request body
   - Validate status is one of: pending, picked_up, in_transit, delivered, cancelled
   - Update delivery in database
   - Emit `delivery:statusUpdated` event to all clients
   - Return updated delivery

3. **Add WebSocket event handlers**
   - Listen for `delivery:updateLocation` events from clients
   - Listen for `delivery:updateStatus` events from clients
   - Broadcast updates to all other connected clients

### Success Criteria
- Location updates persist to database
- Status updates persist to database
- All connected clients receive Socket.IO events
- Invalid status values are rejected

---

## Task 2: Frontend Socket.IO Integration (30 minutes)

### Location
`frontend/src/services/socket.js`

### Requirements
1. **Initialize Socket.IO connection**
   - Connect to backend at `http://localhost:3001`
   - Export the socket instance

2. **Set up event listeners** (in components)
   - Listen for `delivery:created` events
   - Listen for `delivery:locationUpdated` events
   - Listen for `delivery:statusUpdated` events

### Files to Update
- `frontend/src/services/socket.js` - Initialize connection
- `frontend/src/pages/DeliveriesPage.jsx` - Listen for status updates
- `frontend/src/pages/LiveMapPage.jsx` - Listen for location updates

### Success Criteria
- Socket connects to backend successfully
- Console shows "Client connected" message on backend
- Frontend receives and processes real-time events

---

## Task 3: Real-Time UI Updates (30 minutes)

### Location
`frontend/src/pages/DeliveriesPage.jsx` and `LiveMapPage.jsx`

### Requirements
1. **DeliveriesPage.jsx**
   - Subscribe to socket events in useEffect
   - When `delivery:created` fires, add to deliveries list
   - When `delivery:statusUpdated` fires, update the specific delivery
   - Clean up socket listeners on unmount

2. **LiveMapPage.jsx**
   - Subscribe to `delivery:locationUpdated` event
   - Update the delivery's position on the map
   - Optionally animate marker movement

### Success Criteria
- New deliveries appear without page refresh
- Status changes appear instantly in both windows
- Map markers update position in real-time
- No memory leaks (listeners cleaned up)

---

## Testing Checklist

Open two browser windows side-by-side and verify:

- [ ] Create a delivery in window 1 → appears in window 2
- [ ] Update delivery status in window 1 → updates in window 2
- [ ] Both windows show the same status badges
- [ ] Map view updates when location changes
- [ ] No console errors
- [ ] Backend logs show socket connections

---

## Bonus Tasks (if time permits)

1. **Add connection status indicator**
   - Show "Connected" or "Disconnected" in UI
   - Display reconnection attempts

2. **Optimize updates**
   - Only update changed deliveries (don't reload all)
   - Add smooth animation for map marker movements

3. **Add delivery notifications**
   - Show toast/alert when delivery status changes
   - Play sound notification

---

## Hints

### Socket.IO Client Setup
```javascript
import { io } from 'socket.io-client';

const socket = io('http://localhost:3001');

socket.on('connect', () => {
  console.log('Connected to server');
});
```

### Emitting Events from Backend
```javascript
io.emit('eventName', data);  // Send to all clients
socket.broadcast.emit('eventName', data);  // Send to all except sender
```

### Listening in React
```javascript
useEffect(() => {
  socket.on('eventName', (data) => {
    // Handle event
  });

  return () => {
    socket.off('eventName');  // Clean up!
  };
}, []);
```

### Updating Array State
```javascript
// Add new item
setDeliveries(prev => [newDelivery, ...prev]);

// Update specific item
setDeliveries(prev =>
  prev.map(d => d.id === updatedDelivery.id ? updatedDelivery : d)
);
```

---

## Time Management

- **0-30 min:** Backend WebSocket handlers
- **30-60 min:** Frontend socket integration
- **60-90 min:** Real-time UI updates and testing

Take breaks if needed. Ask questions if stuck!
