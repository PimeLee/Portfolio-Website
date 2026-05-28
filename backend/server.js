import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Import routes
import authRoutes from './routes/auth.js';
import projectRoutes from './routes/projects.js';
import serviceRoutes from './routes/services.js';
import aboutRoutes from './routes/about.js';
import experienceRoutes from './routes/experience.js';
import contactRoutes from './routes/contact.js';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Build allowed origins for CORS
const PROD_ORIGINS = [
  'https://silasshrestha.dev',
  'https://www.silasshrestha.dev',
  process.env.ADMIN_ORIGIN, // e.g., https://admin.silasshrestha.dev
].filter(Boolean);

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? PROD_ORIGINS
    : ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files from React build
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist')));
}

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/experience', experienceRoutes);
app.use('/api/contact', contactRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Portfolio API is running' });
});

// In production, if Host matches admin subdomain, serve admin SPA index
if (process.env.NODE_ENV === 'production') {
  const adminHost = process.env.ADMIN_HOST; // e.g., admin.silasshrestha.dev
  if (adminHost) {
    app.get('*', (req, res, next) => {
      const host = req.headers.host || '';
      if (host.split(':')[0].toLowerCase() === adminHost.toLowerCase()) {
        return res.sendFile(path.join(__dirname, '../dist/admin.html'));
      }
      return next();
    });
  }
}

// Serve /admin path explicitly to admin SPA (useful if sharing main host)
if (process.env.NODE_ENV === 'production') {
  app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/admin.html'));
  });
}

// Serve public SPA for remaining non-API routes in production
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!', 
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio')
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });

export default app;

