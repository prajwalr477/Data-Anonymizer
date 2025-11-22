const express = require('express');
const router = express.Router();
const { getLogs, getStats } = require('../controllers/logController');
const rateLimiter = require('../middleware/rateLimit');

router.get('/', rateLimiter, getLogs);
router.get('/stats', rateLimiter, getStats);

module.exports = router;
