import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';

const JSONFormatter = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState(null);

  const formatJSON = () => {
    if (!input.trim()) {
      setError('Please enter JSON data');
      setIsValid(false);
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      setOutput(formatted);
      setError('');
      setIsValid(true);
    } catch (err) {
      setError(`Invalid JSON: ${err.message}`);
      setIsValid(false);
      setOutput('');
    }
  };

  const minifyJSON = () => {
    if (!input.trim()) {
      setError('Please enter JSON data');
      setIsValid(false);
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      setError('');
      setIsValid(true);
    } catch (err) {
      setError(`Invalid JSON: ${err.message}`);
      setIsValid(false);
      setOutput('');
    }
  };

  const validateJSON = () => {
    if (!input.trim()) {
      setError('Please enter JSON data');
      setIsValid(false);
      return;
    }

    try {
      JSON.parse(input);
      setError('');
      setIsValid(true);
    } catch (err) {
      setError(`Invalid JSON: ${err.message}`);
      setIsValid(false);
    }
  };

  const clearAll = () => {
    setInput('');
    setOutput('');
    setError('');
    setIsValid(null);
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">📋 JSON Formatter & Validator</h2>
      <p className="tool-description">Format, validate, and beautify JSON data</p>

      <div className="input-group">
        <label className="input-label">Input JSON</label>
        <textarea
          className="input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='{"key": "value"}'
          rows={8}
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <button className="btn-primary" onClick={formatJSON}>✨ Format</button>
        <button className="btn-secondary" onClick={minifyJSON}>➖ Minify</button>
        <button className="btn-secondary" onClick={validateJSON}>✅ Validate</button>
        <button className="btn-secondary" onClick={clearAll}>🗑️ Clear</button>
      </div>

      {error && (
        <div className="error-text" style={{ color: 'var(--error)', marginTop: '1rem' }}>
          ⚠️ {error}
        </div>
      )}

      {isValid === true && !error && (
        <div style={{ color: 'var(--success)', marginTop: '1rem', fontWeight: 500 }}>
          ✅ Valid JSON
        </div>
      )}

      {output && (
        <div className="result-area">
          <CopyButton text={output} />
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: '0.9rem' }}>
            {output}
          </pre>
        </div>
      )}
    </div>
  );
};

export default JSONFormatter;
