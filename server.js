const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static frontend
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Database connection
const db = require('./src/db');

// API routes
app.use('/api/courses', require('./src/routes/courses'));
app.use('/api/students', require('./src/routes/students'));
app.use('/api/demo-bookings', require('./src/routes/demoBookings'));
app.use('/api/invoices', require('./src/routes/invoices'));
app.use('/api', require('./src/routes/public'));
app.use('/api/admin', require('./src/routes/adminAuth'));

// Fallback to index.html for frontend routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`VISION TECHNOLOGY server running on port ${PORT}`);
});


