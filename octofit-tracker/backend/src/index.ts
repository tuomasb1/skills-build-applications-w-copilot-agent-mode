import express from 'express';
import cors from 'cors';
import { connectDatabase } from './config/database.js';
import { createApiRouter } from './routes/api.js';

const app = express();
const PORT = Number(process.env.PORT ?? 8000);
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : `http://localhost:${PORT}`;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
await connectDatabase();

app.use('/api', createApiRouter(baseUrl));

// Start server
app.listen(PORT, () => {
  console.log(`✓ Server running on ${baseUrl}`);
  console.log(`✓ API health check: ${baseUrl}/api/health`);
  console.log(`✓ Frontend available at http://localhost:5173`);
  console.log('✓ MongoDB database: octofit_db');
});
