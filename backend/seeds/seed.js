const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const sampleDeliveries = [
  {
    customer_name: 'John Doe',
    address: '123 Main St, Dhaka',
    phone: '+880 1712-345678',
    status: 'in_transit',
    lat: 23.8103,
    lng: 90.4125
  },
  {
    customer_name: 'Jane Smith',
    address: '456 Park Ave, Dhaka',
    phone: '+880 1723-456789',
    status: 'picked_up',
    lat: 23.7808,
    lng: 90.4200
  },
  {
    customer_name: 'Bob Johnson',
    address: '789 Lake Rd, Dhaka',
    phone: '+880 1734-567890',
    status: 'pending',
    lat: 23.8200,
    lng: 90.4300
  },
  {
    customer_name: 'Alice Williams',
    address: '321 Hill St, Dhaka',
    phone: '+880 1745-678901',
    status: 'delivered',
    lat: 23.7500,
    lng: 90.3900
  },
  {
    customer_name: 'Charlie Brown',
    address: '654 Valley Blvd, Dhaka',
    phone: '+880 1756-789012',
    status: 'in_transit',
    lat: 23.8500,
    lng: 90.4500
  }
];

db.serialize(() => {
  // Create table
  db.run(`
    CREATE TABLE IF NOT EXISTS deliveries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      address TEXT NOT NULL,
      phone TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      lat REAL DEFAULT 23.8103,
      lng REAL DEFAULT 90.4125,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Clear existing data
  db.run('DELETE FROM deliveries');

  // Insert sample data
  const stmt = db.prepare(`
    INSERT INTO deliveries (customer_name, address, phone, status, lat, lng)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  sampleDeliveries.forEach(delivery => {
    stmt.run(
      delivery.customer_name,
      delivery.address,
      delivery.phone,
      delivery.status,
      delivery.lat,
      delivery.lng
    );
  });

  stmt.finalize();

  console.log('Database seeded successfully with', sampleDeliveries.length, 'deliveries');
});

db.close();
