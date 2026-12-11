import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';

const TextCaseConverter = () => {
  const [input, setInput] = useState('');
  const [cases, setCases] = useState({});

  const convertAll = () => {
    if (!input.trim()) return;

    setCases({
      original: input,
      lowercase: input.toLowerCase(),
      uppercase: input.toUpperCase(),
      sentence: input.charAt(0).toUpperCase() + input.slice(1).toLowerCase(),
      title: input.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()),
      alternating: input.split('').map((c, i) => i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()).join(''),
      inverse: input.split('').map((c) => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join(''),
      camelCase: input.replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase()),
      pascalCase: input.replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase()).replace(/^[a-z]/, (c) => c.toUpperCase()),
      snakeCase: input.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '').toLowerCase(),
      kebabCase: input.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase(),
      constantCase: input.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '').toUpperCase()
    });
  };

  const clearAll = () => {
    setInput('');
    setCases({});
  };

  const copyResult = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">Aa Text Case Converter</h2>
      <p className="tool-description">Transform text between different case formats</p>

      <div className="input-group">
        <label className="input-label">Enter Text</label>
        <textarea
          className="input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to convert..."
          rows={4}
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <button className="btn-primary" onClick={convertAll}>✨ Convert All</button>
        <button className="btn-secondary" onClick={clearAll}>🗑️ Clear</button>
      </div>

      {Object.keys(cases).length > 0 && (
        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {Object.entries(cases).map(([caseName, value]) => (
            <div key={caseName} className="result-area">
              <CopyButton text={value} />
              <div className="result-label">{formatCaseName(caseName)}</div>
              <div style={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>{value}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const formatCaseName = (name) => {
  return name
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .replace(/_/g, ' ');
};

export default TextCaseConverter;
