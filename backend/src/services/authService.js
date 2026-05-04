const jwt = require('jsonwebtoken');
const { jwtSecret, jwtExpiration } = require('../config/env');

const generateToken = (admin) => {
  return jwt.sign(
    {
      id: admin.id,
      email: admin.email
    },
    jwtSecret,
    {
      expiresIn: jwtExpiration
    }
  );
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, jwtSecret);
  } catch (error) {
    throw new Error('Invalid token');
  }
};

module.exports = {
  generateToken,
  verifyToken
};
