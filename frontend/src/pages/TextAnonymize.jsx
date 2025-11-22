import React, { useState } from 'react';
import { anonymizeText } from '../services/anonymizeService';
import { validateText } from '../utils/validators';
import Button from '../components/common/Button';
import './TextAnonymize.css';

const TextAnonymize = ({ showToast }) => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [entities, setEntities] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAnonymize = async () => {
    const validation = validateText(inputText);
    if (!validation.valid) {
      showToast(validation.message, 'error');
      return;
    }

    setLoading(true);
    try {
      const result = await anonymizeText(inputText);
      setOutputText(result.anonymizedText);
      setEntities(result.entities);
      showToast(`Successfully anonymized ${result.totalCount} PII entities`, 'success');
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    showToast('Copied to clipboard', 'success');
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setEntities([]);
  };

  const sampleText = `Contact John Smith at john.smith@email.com or call 555-123-4567.
His SSN is 123-45-6789 and he lives at 123 Main Street, New York.
Credit card: 1234-5678-9012-3456
IP: 192.168.1.1
DOB: 12/15/1985`;

  return (
    <div className="text-anonymize">
      <div className="text-anonymize__header">
        <h2>Text Anonymization</h2>
        <p>Paste your text below to detect and anonymize PII</p>
      </div>

      <div className="text-anonymize__grid">
        <div className="text-anonymize__section">
          <div className="section-header">
            <h3>Input Text</h3>
            <button 
              className="link-button"
              onClick={() => setInputText(sampleText)}
            >
              Load Sample
            </button>
          </div>
          <textarea
            className="text-anonymize__textarea"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste your text here..."
            rows={15}
          />
          <div className="text-anonymize__actions">
            <Button onClick={handleAnonymize} loading={loading} fullWidth>
              Anonymize Text
            </Button>
            <Button onClick={handleClear} variant="secondary" fullWidth>
              Clear
            </Button>
          </div>
        </div>

        {outputText && (
          <div className="text-anonymize__section">
            <div className="section-header">
              <h3>Anonymized Output</h3>
              <button className="link-button" onClick={handleCopy}>
                📋 Copy
              </button>
            </div>
            <div className="text-anonymize__output">
              {outputText}
            </div>

            {entities.length > 0 && (
              <div className="entities-detected">
                <h4>Detected PII ({entities.length})</h4>
                <div className="entities-list">
                  {entities.map((entity, index) => (
                    <div key={index} className="entity-item">
                      <span className="entity-type">{entity.label}</span>
                      <span className="entity-value">{entity.original} → {entity.anonymized}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TextAnonymize;
