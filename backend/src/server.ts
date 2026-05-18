import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';

// Load environment variables
dotenv.config();

// Import routes
import authRoutes from './routes/authRoutes.ts';
import bannerRoutes from './routes/bannerRoutes.ts';
import newsRoutes from './routes/newsRoutes.ts';
import reelRoutes from './routes/reelRoutes.ts';
import configRoutes from './routes/configRoutes.ts';

// Import middleware
import { errorHandler } from './utils/errors.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? 'https://minianort.org'
    : ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve static files from storage
app.use('/uploads', express.static(path.join(__dirname, '../../storage/uploads')));

// API Routes
app.use('/auth', authRoutes);
app.use('/banners', bannerRoutes);
app.use('/news', newsRoutes);
app.use('/reels', reelRoutes);
app.use('/config', configRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    timestamp: new Date().toISOString(),
  });
});

// Error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation available at http://localhost:${PORT}/api-docs`);
});
