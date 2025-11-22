const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['text', 'file'],
    required: true
  },
  fileName: {
    type: String,
    default: null
  },
  fileType: {
    type: String,
    default: null
  },
  piiDetected: [{
    type: {
      type: String,
      required: true
    },
    count: {
      type: Number,
      default: 1
    }
  }],
  totalPIICount: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['success', 'error', 'processing'],
    default: 'processing'
  },
  errorMessage: {
    type: String,
    default: null
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Log', LogSchema);
