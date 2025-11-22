import { MAX_FILE_SIZE, MAX_TEXT_LENGTH, FILE_TYPES } from './constants';

export const validateText = (text) => {
  if (!text || text.trim().length === 0) {
    return {
      valid: false,
      message: 'Text cannot be empty'
    };
  }
  
  if (text.length > MAX_TEXT_LENGTH) {
    return {
      valid: false,
      message: `Text is too long. Maximum ${MAX_TEXT_LENGTH} characters allowed.`
    };
  }
  
  return {
    valid: true,
    message: ''
  };
};

export const validateFile = (file) => {
  if (!file) {
    return {
      valid: false,
      message: 'Please select a file'
    };
  }
  
  const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
  const allowedTypes = Object.values(FILE_TYPES);
  
  if (!allowedTypes.includes(fileExtension)) {
    return {
      valid: false,
      message: 'Only .txt and .csv files are supported'
    };
  }
  
  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      message: `File size exceeds ${MAX_FILE_SIZE / (1024 * 1024)}MB limit`
    };
  }
  
  return {
    valid: true,
    message: ''
  };
};

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};
