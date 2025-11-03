const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const shipmentRoutes = require('./routes/Shipments');

const app = express();
const PORT = 5000;
const MONGO_URI = 'your mongodb connection string';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/shipments', shipmentRoutes);

// MongoDB Connection
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Connected to MongoDB');
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
});
