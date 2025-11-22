const Joi = require('joi');

exports.validateTextAnonymization = (req, res, next) => {
  const schema = Joi.object({
    text: Joi.string().min(1).max(50000).required()
  });
  
  const { error } = schema.validate(req.body);
  
  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message
    });
  }
  
  next();
};

exports.validateFileUpload = (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'File is required'
    });
  }
  
  const allowedTypes = ['.txt', '.csv'];
  const fileExt = req.file.originalname.substring(req.file.originalname.lastIndexOf('.')).toLowerCase();
  
  if (!allowedTypes.includes(fileExt)) {
    return res.status(400).json({
      success: false,
      message: 'Only .txt and .csv files are allowed'
    });
  }
  
  next();
};
