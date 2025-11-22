const express = require('express');
const router = express.Router();
const anonymizeRoutes = require('./anonymize.routes');
const logRoutes = require('./logs.routes');

router.use('/anonymize', anonymizeRoutes);
router.use('/logs', logRoutes);
router.use('/stats', logRoutes);

module.exports = router;
