const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const uploadMiddleware = require('../middleware/upload');
const uploadController = require('../controllers/uploadController');

router.post('/', authMiddleware, uploadMiddleware.single('file'), uploadController.uploadImage);

module.exports = router;
