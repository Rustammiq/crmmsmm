import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import klantenRoutes from './routes/klanten.js';
import leadsRoutes from './routes/leads.js';
import opportunitiesRoutes from './routes/opportunities.js';
import facturenRoutes from './routes/facturen.js';
import contractenRoutes from './routes/contracten.js';
import productenRoutes from './routes/producten.js';
import aiAgentsRoutes from './routes/aiAgents.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'CRM API is running' });
});

// API Routes
app.use('/api/klanten', klantenRoutes);
app.use('/api/leads', leadsRoutes);
app.use('/api/opportunities', opportunitiesRoutes);
app.use('/api/facturen', facturenRoutes);
app.use('/api/contracten', contractenRoutes);
app.use('/api/producten', productenRoutes);
app.use('/api/ai-agents', aiAgentsRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!', message: err.message });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
});

