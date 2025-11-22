const Log = require('../models/Log');
const logger = require('../utils/logger');

exports.getLogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    const logs = await Log.find()
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();
    
    const count = await Log.countDocuments();
    
    res.json({
      success: true,
      data: {
        logs,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        total: count
      }
    });
    
  } catch (error) {
    logger.error('Get logs error:', error);
    next(error);
  }
};

exports.getStats = async (req, res, next) => {
  try {
    const totalAnonymizations = await Log.countDocuments({ status: 'success' });
    const filesProcessed = await Log.countDocuments({ type: 'file', status: 'success' });
    
    const logs = await Log.find({ status: 'success' });
    const piiTypeCounts = {};
    let totalPIIDetected = 0;
    
    logs.forEach(log => {
      log.piiDetected.forEach(pii => {
        if (!piiTypeCounts[pii.type]) {
          piiTypeCounts[pii.type] = 0;
        }
        piiTypeCounts[pii.type] += pii.count;
        totalPIIDetected += pii.count;
      });
    });
    
    const recentActivity = await Log.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select('type fileName fileType totalPIICount status createdAt');
    
    res.json({
      success: true,
      data: {
        totalAnonymizations,
        filesProcessed,
        totalPIIDetected,
        piiTypeCounts,
        recentActivity
      }
    });
    
  } catch (error) {
    logger.error('Get stats error:', error);
    next(error);
  }
};
