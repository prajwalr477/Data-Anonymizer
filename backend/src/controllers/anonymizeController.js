const axios = require('axios');
const Log = require('../models/Log');
const logger = require('../utils/logger');

const PYTHON_ENGINE_URL = process.env.PYTHON_ENGINE_URL || 'http://localhost:8000';

// Anonymize text
exports.anonymizeText = async (req, res, next) => {
  try {
    const { text } = req.body;
    
    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Text is required'
      });
    }
    
    // Call Python engine
    const response = await axios.post(`${PYTHON_ENGINE_URL}/api/v1/anonymize/text`, {
      text: text
    });
    
    const { anonymized_text, entities, total_count } = response.data;
    
    // Create log entry
    const log = await Log.create({
      type: 'text',
      piiDetected: entities.map(e => ({ type: e.type, count: 1 })),
      totalPIICount: total_count,
      status: 'success'
    });
    
    logger.info(`Text anonymized successfully. Log ID: ${log._id}`);
    
    res.json({
      success: true,
      data: {
        anonymizedText: anonymized_text,
        entities: entities,
        totalCount: total_count,
        logId: log._id
      }
    });
    
  } catch (error) {
    logger.error('Text anonymization error:', error);
    
    await Log.create({
      type: 'text',
      status: 'error',
      errorMessage: error.message
    });
    
    next(error);
  }
};

// Anonymize file
exports.anonymizeFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'File is required'
      });
    }
    
    const file = req.file;
    const fileType = file.originalname.split('.').pop().toLowerCase();
    
    if (!['txt', 'csv'].includes(fileType)) {
      return res.status(400).json({
        success: false,
        message: 'Only .txt and .csv files are supported'
      });
    }
    
    const fs = require('fs');
    const fileContent = fs.readFileSync(file.path, 'utf-8');
    
    const endpoint = fileType === 'csv' ? 'csv' : 'text';
    const response = await axios.post(`${PYTHON_ENGINE_URL}/api/v1/anonymize/${endpoint}`, 
      fileType === 'csv' ? { csv_content: fileContent } : { text: fileContent }
    );
    
    const { anonymized_text, anonymized_csv, entities, total_count } = response.data;
    
    const log = await Log.create({
      type: 'file',
      fileName: file.originalname,
      fileType: fileType,
      piiDetected: entities.map(e => ({ type: e.type, count: 1 })),
      totalPIICount: total_count,
      status: 'success'
    });
    
    logger.info(`File anonymized successfully. Log ID: ${log._id}`);
    
    fs.unlinkSync(file.path);
    
    res.json({
      success: true,
      data: {
        anonymizedContent: anonymized_csv || anonymized_text,
        entities: entities,
        totalCount: total_count,
        fileName: file.originalname,
        fileType: fileType,
        logId: log._id
      }
    });
    
  } catch (error) {
    logger.error('File anonymization error:', error);
    
    if (req.file) {
      const fs = require('fs');
      try {
        fs.unlinkSync(req.file.path);
      } catch (e) {}
    }
    
    await Log.create({
      type: 'file',
      fileName: req.file ? req.file.originalname : null,
      status: 'error',
      errorMessage: error.message
    });
    
    next(error);
  }
};

// Detect PII
exports.detectPII = async (req, res, next) => {
  try {
    const { text } = req.body;
    
    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Text is required'
      });
    }
    
    const response = await axios.post(`${PYTHON_ENGINE_URL}/api/v1/detect`, {
      text: text
    });
    
    res.json({
      success: true,
      data: response.data
    });
    
  } catch (error) {
    logger.error('PII detection error:', error);
    next(error);
  }
};
