const bcrypt = require('bcryptjs');
const store = require('../data/store');
const { generateToken } = require('../services/authService');

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const admin = store.findOne('admins', (entry) => entry.email.toLowerCase() === email.toLowerCase());

    if (!admin) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    if (!admin.isActive) {
      return res.status(403).json({ error: 'Admin account is inactive' });
    }

    const token = generateToken(admin);

    res.json({
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        fullName: admin.fullName
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed', message: error.message });
  }
};

exports.me = async (req, res) => {
  try {
    const admin = store.findById('admins', req.adminId);

    if (!admin) {
      return res.status(404).json({ error: 'Admin not found' });
    }

    res.json({
      id: admin.id,
      email: admin.email,
      fullName: admin.fullName
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch admin', message: error.message });
  }
};

exports.createAdmin = async (req, res) => {
  try {
    const { email, password, fullName } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const existingAdmin = store.findOne('admins', (entry) => entry.email.toLowerCase() === email.toLowerCase());

    if (existingAdmin) {
      return res.status(400).json({ error: 'Email already in use' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = store.createItem('admins', {
      email,
      password: hashedPassword,
      fullName,
      isActive: true
    });

    res.status(201).json({
      id: admin.id,
      email: admin.email,
      fullName: admin.fullName
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create admin', message: error.message });
  }
};
