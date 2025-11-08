require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const db = require('./database');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Initialize database
db.initialize();

// REST API Routes
app.get('/api/deliveries', (req, res) => {
  db.getAllDeliveries((err, deliveries) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(deliveries);
  });
});

app.get('/api/deliveries/:id', (req, res) => {
  db.getDeliveryById(req.params.id, (err, delivery) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!delivery) {
      return res.status(404).json({ error: 'Delivery not found' });
    }
    res.json(delivery);
  });
});

app.post('/api/deliveries', (req, res) => {
  const { customer_name, address, phone } = req.body;

  if (!customer_name || !address || !phone) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  db.createDelivery({ customer_name, address, phone }, (err, delivery) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    // Notify all connected clients about new delivery
    io.emit('delivery:created', delivery);
    res.status(201).json(delivery);
  });
});

// TODO: Implement PATCH endpoint to update delivery location
// Hint: You'll need to:
// 1. Update the delivery's lat and lng in the database
// 2. Emit a Socket.IO event to notify all clients
// 3. Return the updated delivery
app.patch('/api/deliveries/:id/location', (req, res) => {
  // YOUR CODE HERE
  res.status(501).json({ error: 'Not implemented' });
});

// TODO: Implement PATCH endpoint to update delivery status
// Hint: Valid statuses are: 'pending', 'picked_up', 'in_transit', 'delivered', 'cancelled'
app.patch('/api/deliveries/:id/status', (req, res) => {
  // YOUR CODE HERE
  res.status(501).json({ error: 'Not implemented' });
});

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // TODO: Implement real-time location updates
  // Hint: Listen for 'delivery:updateLocation' event from clients
  // Update the database and broadcast to all other clients
  socket.on('delivery:updateLocation', (data) => {
    // YOUR CODE HERE
  });

  // TODO: Implement real-time status updates
  // Hint: Listen for 'delivery:updateStatus' event from clients
  socket.on('delivery:updateStatus', (data) => {
    // YOUR CODE HERE
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
