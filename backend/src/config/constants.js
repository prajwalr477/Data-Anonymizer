module.exports = {
  PII_TYPES: {
    EMAIL: 'email',
    PHONE: 'phone',
    SSN: 'ssn',
    CREDIT_CARD: 'credit_card',
    NAME: 'name',
    ADDRESS: 'address',
    DATE: 'date',
    IP_ADDRESS: 'ip_address',
    ZIP_CODE: 'zip_code'
  },
  
  FILE_TYPES: {
    TXT: '.txt',
    CSV: '.csv'
  },
  
  MAX_FILE_SIZE: parseInt(process.env.MAX_FILE_SIZE_MB || '5') * 1024 * 1024,
  
  STATUS: {
    SUCCESS: 'success',
    ERROR: 'error',
    PROCESSING: 'processing'
  }
};
