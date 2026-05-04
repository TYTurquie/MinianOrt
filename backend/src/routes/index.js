const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/banners', require('./banners'));
router.use('/videos', require('./videos'));
router.use('/news', require('./news'));
router.use('/hebcal', require('./hebcal'));

module.exports = router;
