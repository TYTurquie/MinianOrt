const express = require('express');
const router = express.Router();
const newsController = require('../controllers/newsController');
const authMiddleware = require('../middleware/auth');
const uploadMiddleware = require('../middleware/upload');

// Public routes
router.get('/', newsController.getNews);
router.get('/featured', newsController.getFeaturedNews);
router.get('/:id', newsController.getNewsById);

// Admin routes
router.post('/', authMiddleware, uploadMiddleware.single('image'), newsController.createNews);
router.put('/:id', authMiddleware, uploadMiddleware.single('image'), newsController.updateNews);
router.delete('/:id', authMiddleware, newsController.deleteNews);

module.exports = router;
