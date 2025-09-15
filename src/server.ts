// src/server.ts

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import noteRoutes from './routes/note.routes';
import tenantRoutes from './routes/tenant.routes';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// GLOBAL MIDDLEWARE
// Enable Cross-Origin Resource Sharing for your frontend
app.use(cors()); 
// Allow the server to understand JSON formatted request bodies
app.use(express.json());

// HEALTH CHECK ROUTE
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// API ROUTES
// All authentication routes will start with /api/auth
app.use('/api/auth', authRoutes);
// All note-related routes will start with /api/notes
app.use('/api/notes', noteRoutes);
// All tenant-related routes will start with /api/tenants
app.use('/api/tenants', tenantRoutes);


// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});

export default app; // Required for Vercel deployment