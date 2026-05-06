require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const { sequelize, createDatabaseIfNotExists } = require('./config/sequelize');
const { port, nodeEnv } = require('./config/env');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, '../', require('./config/env').uploadDir)));

// API routes
app.use('/api', routes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', environment: nodeEnv });
});

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Database connection and server startup
const startServer = async () => {
  try {
    // Create database if it does not exist (Postgres/MSSQL support)
    await createDatabaseIfNotExists();

    // Test database connection
    await sequelize.authenticate();
    console.log('Database connection successful');

    // Run migrations
    await sequelize.sync({ alter: false });
    console.log('Database synchronized');

    // Start server
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port} in ${nodeEnv} mode`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;
