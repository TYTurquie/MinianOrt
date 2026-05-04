require('dotenv').config();

module.exports = {
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  jwtExpiration: process.env.JWT_EXPIRATION || '7d',
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  hebcalApiUrl: process.env.HEBCAL_API_URL || 'https://www.hebcal.com/hebcal',
  uploadDir: process.env.UPLOAD_DIR || 'uploads'
};
