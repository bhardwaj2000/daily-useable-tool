import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';

const UNITS = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
const BYTE_SIZES = {
  Bytes: 1,
  KB: 1024,
  MB: 1024 * 1024,
  GB: 1024 * 1024 * 1024,
  TB: 1024 * 1024 * 1024 * 1024,
  PB: 1024 * 1024 * 1024 * 1024 * 1024
};

const FileSizeConverter = () => {
  const [inputValue, setInputValue] = useState('');
  const [inputUnit, setInputUnit] = useState('MB');
  const [results, setResults] = useState({});

  const convert = () => {
    const value = parseFloat(inputValue);
    if (isNaN(value) || value < 0) {
      setResults({});
      return;
    }

    const bytes = value * BYTE_SIZES[inputUnit];
    const converted = {};

    UNITS.forEach((unit) => {
      converted[unit] = {
        value: (bytes / BYTE_SIZES[unit]).toLocaleString('en-US', {
          maximumFractionDigits: 6,
          minimumFractionDigits: 0
        }),
        bytes: bytes.toLocaleString('en-US')
      };
    });

    setResults(converted);
  };

  const clearAll = () => {
    setInputValue('');
    setResults({});
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">💾 File Size Converter</h2>
      <p className="tool-description">Convert between bytes, KB, MB, GB, and TB</p>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="input-group">
          <label className="input-label">Value</label>
          <input
            type="number"
            className="input-field"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter file size..."
            min="0"
          />
        </div>
        <div className="input-group">
          <label className="input-label">Unit</label>
          <select className="input-field" value={inputUnit} onChange={(e) => setInputUnit(e.target.value)}>
            {UNITS.map((unit) => (
              <option key={unit} value={unit}>{unit}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button className="btn-primary" onClick={convert}>🔄 Convert</button>
        <button className="btn-secondary" onClick={clearAll}>🗑️ Clear</button>
      </div>

      {Object.keys(results).length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <div style={{
            padding: '1rem',
            background: 'var(--bg-color)',
            borderRadius: 'var(--radius-md)',
            border: '1px dashed var(--border-color)',
            marginBottom: '1rem'
          }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
              Total Bytes
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 600, fontFamily: 'monospace' }}>
              {results.Bytes.bytes} Bytes
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            {UNITS.filter((u) => u !== 'Bytes').map((unit) => (
              <div
                key={unit}
                style={{
                  background: 'var(--bg-color)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  {unit}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-color)' }}>
                  {results[unit]?.value}
                </div>
              </div>
            ))}
          </div>

          <div className="result-area" style={{ marginTop: '1.5rem' }}>
            <CopyButton
              text={UNITS.map((unit) => `${unit}: ${results[unit]?.value}`).join(' | ')}
            />
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: '0.85rem' }}>
              {UNITS.map((unit) => `${unit}: ${results[unit]?.value}`).join('\n')}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileSizeConverter;
