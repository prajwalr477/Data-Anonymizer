import React, { useState } from 'react';
import { anonymizeFile } from '../services/anonymizeService';
import { validateFile, formatFileSize } from '../utils/validators';
import Button from '../components/common/Button';
import './FileAnonymize.css';

const FileAnonymize = ({ showToast }) => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (selectedFile) => {
    const validation = validateFile(selectedFile);
    if (!validation.valid) {
      showToast(validation.message, 'error');
      return;
    }

    setFile(selectedFile);
    setResult(null);
  };

  const handleAnonymize = async () => {
    if (!file) {
      showToast('Please select a file first', 'error');
      return;
    }

    setLoading(true);
    try {
      const result = await anonymizeFile(file);
      setResult(result);
      showToast(`Successfully anonymized ${result.totalCount} PII entities`, 'success');
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result) return;

    const blob = new Blob([result.anonymizedContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `anonymized_${result.fileName}`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    showToast('File downloaded', 'success');
  };

  const handleClear = () => {
    setFile(null);
    setResult(null);
  };

  return (
    <div className="file-anonymize">
      <div className="file-anonymize__header">
        <h2>File Anonymization</h2>
        <p>Upload .txt or .csv files to detect and anonymize PII</p>
      </div>

      <div className="file-anonymize__content">
        {!file ? (
          <div 
            className={`file-drop-zone ${dragActive ? 'file-drop-zone--active' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="file-drop-zone__icon">📁</div>
            <h3>Drag & Drop File Here</h3>
            <p>or</p>
            <label className="file-drop-zone__button">
              <input
                type="file"
                accept=".txt,.csv"
                onChange={(e) => e.target.files[0] && handleFileSelect(e.target.files[0])}
                style={{ display: 'none' }}
              />
              Browse Files
            </label>
            <p className="file-drop-zone__hint">Supported: .txt, .csv (Max 5MB)</p>
          </div>
        ) : (
          <div className="file-selected">
            <div className="file-info">
              <div className="file-info__icon">
                {file.name.endsWith('.csv') ? '📊' : '📄'}
              </div>
              <div className="file-info__details">
                <h4>{file.name}</h4>
                <p>{formatFileSize(file.size)}</p>
              </div>
              <button className="file-info__remove" onClick={handleClear}>✕</button>
            </div>

            <div className="file-actions">
              <Button onClick={handleAnonymize} loading={loading} fullWidth>
                Anonymize File
              </Button>
            </div>

            {result && (
              <div className="file-result">
                <h4>✓ Anonymization Complete</h4>
                <div className="result-stats">
                  <div className="stat-item">
                    <span className="stat-label">PII Detected:</span>
                    <span className="stat-value">{result.totalCount}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">File Type:</span>
                    <span className="stat-value">{result.fileType.toUpperCase()}</span>
                  </div>
                </div>

                {result.entities && result.entities.length > 0 && (
                  <div className="entities-detected">
                    <h5>Detected PII Types:</h5>
                    <div className="entities-list">
                      {result.entities.map((entity, index) => (
                        <div key={index} className="entity-badge">
                          {entity.label}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Button onClick={handleDownload} fullWidth>
                  ⬇ Download Anonymized File
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FileAnonymize;
