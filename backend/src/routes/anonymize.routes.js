const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { anonymizeText, anonymizeFile, detectPII } = require('../controllers/anonymizeController');
const { validateTextAnonymization, validateFileUpload } = require('../middleware/validator');
const rateLimiter = require('../middleware/rateLimit');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE_MB || '5') * 1024 * 1024
  }
});

router.post('/text', rateLimiter, validateTextAnonymization, anonymizeText);
router.post('/file', rateLimiter, upload.single('file'), validateFileUpload, anonymizeFile);
router.post('/detect', rateLimiter, validateTextAnonymization, detectPII);

module.exports = router;
