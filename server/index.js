import dotenv from 'dotenv';
// Load environment variables BEFORE importing other modules
dotenv.config();

import express from 'express';
import cors from 'cors';

import placesRoutes from './routes/places.js';
import routesRoutes from './routes/routes.js';
import airQualityRoutes from './routes/airQuality.js';
import chatRoutes from './routes/chat.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/places', placesRoutes);
app.use('/api/routes', routesRoutes);
app.use('/api/air-quality', airQualityRoutes);
app.use('/api/chat', chatRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
