import express from 'express';
import cors from 'cors';
import { connectDatabase } from './config/database.js';

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
await connectDatabase();

// Basic health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'OctoFit Tracker API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ Frontend available at http://localhost:5173`);
  console.log(`✓ MongoDB running on mongodb://localhost:27017`);
});
