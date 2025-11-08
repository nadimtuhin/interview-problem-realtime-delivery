const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '..', 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const initialize = () => {
  db.serialize(() => {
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
  });
};

const getAllDeliveries = (callback) => {
  db.all('SELECT * FROM deliveries ORDER BY created_at DESC', callback);
};

const getDeliveryById = (id, callback) => {
  db.get('SELECT * FROM deliveries WHERE id = ?', [id], callback);
};

const createDelivery = (data, callback) => {
  const { customer_name, address, phone } = data;
  const stmt = db.prepare(
    'INSERT INTO deliveries (customer_name, address, phone) VALUES (?, ?, ?)'
  );

  stmt.run(customer_name, address, phone, function(err) {
    if (err) {
      callback(err);
    } else {
      getDeliveryById(this.lastID, callback);
    }
  });

  stmt.finalize();
};

const updateDeliveryLocation = (id, lat, lng, callback) => {
  const stmt = db.prepare(
    'UPDATE deliveries SET lat = ?, lng = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
  );

  stmt.run(lat, lng, id, function(err) {
    if (err) {
      callback(err);
    } else {
      getDeliveryById(id, callback);
    }
  });

  stmt.finalize();
};

const updateDeliveryStatus = (id, status, callback) => {
  const validStatuses = ['pending', 'picked_up', 'in_transit', 'delivered', 'cancelled'];

  if (!validStatuses.includes(status)) {
    return callback(new Error('Invalid status'));
  }

  const stmt = db.prepare(
    'UPDATE deliveries SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
  );

  stmt.run(status, id, function(err) {
    if (err) {
      callback(err);
    } else {
      getDeliveryById(id, callback);
    }
  });

  stmt.finalize();
};

module.exports = {
  initialize,
  getAllDeliveries,
  getDeliveryById,
  createDelivery,
  updateDeliveryLocation,
  updateDeliveryStatus
};
