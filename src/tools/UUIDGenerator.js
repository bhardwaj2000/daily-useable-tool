import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';
import { v4 as uuidv4 } from 'uuid';

const UUIDGenerator = () => {
  const [uuids, setUuids] = useState([]);
  const [count, setCount] = useState(1);
  const [version, setVersion] = useState(4);
  const [format, setFormat] = useState('standard');
  const [history, setHistory] = useState([]);

  const generate = () => {
    const generated = [];
    for (let i = 0; i < count; i++) {
      let uuid;
      if (version === 4) {
        uuid = uuidv4();
      } else {
        uuid = crypto.randomUUID ? crypto.randomUUID() : uuidv4();
      }

      let formatted = uuid;
      if (format === 'uppercase') {
        formatted = uuid.toUpperCase();
      } else if (format === 'nounderscores') {
        formatted = uuid.replace(/-/g, '');
      } else if (format === 'urn') {
        formatted = `urn:uuid:${uuid}`;
      }

      generated.push({ original: uuid, formatted, timestamp: new Date().toLocaleTimeString() });
    }
    setUuids(generated);
    setHistory((prev) => [...generated, ...prev].slice(0, 50));
  };

  const clearAll = () => {
    setUuids([]);
  };

  const clearHistory = () => {
    setHistory([]);
    setUuids([]);
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">🎯 UUID Generator</h2>
      <p className="tool-description">Generate universally unique identifiers (UUID v4)</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="input-group">
          <label className="input-label">How many?</label>
          <input
            type="number"
            className="input-field"
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(100, parseInt(e.target.value) || 1)))}
            min="1"
            max="100"
          />
        </div>
        <div className="input-group">
          <label className="input-label">Version</label>
          <select className="input-field" value={version} onChange={(e) => setVersion(parseInt(e.target.value))}>
            <option value={4}>v4 (Random)</option>
          </select>
        </div>
        <div className="input-group">
          <label className="input-label">Format</label>
          <select className="input-field" value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="standard">Standard</option>
            <option value="uppercase">Uppercase</option>
            <option value="nounderscores">No Dashes</option>
            <option value="urn">URN Style</option>
          </select>
        </div>
      </div>

      <button className="btn-primary" onClick={generate}>🎯 Generate UUID{count > 1 ? 's' : ''}</button>

      {uuids.length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <label className="input-label" style={{ margin: 0 }}>Generated</label>
            <CopyButton text={uuids.map((u) => u.formatted).join('\n')} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {uuids.map((uuid, i) => (
              <div
                key={i}
                style={{
                  padding: '1rem',
                  background: 'var(--bg-color)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  fontFamily: 'monospace',
                  fontSize: '1.1rem',
                  textAlign: 'center'
                }}
              >
                {uuid.formatted}
              </div>
            ))}
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <label className="input-label" style={{ margin: 0 }}>History (Last 50)</label>
            <button className="btn-secondary" onClick={clearHistory} style={{ fontSize: '0.85rem', padding: '0.5rem 0.75rem' }}>
              🗑️ Clear
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '300px', overflowY: 'auto' }}>
            {history.slice(0, 20).map((uuid, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.5rem 0.75rem',
                  background: 'var(--bg-color)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  fontFamily: 'monospace',
                  fontSize: '0.85rem'
                }}
              >
                <span style={{ color: 'var(--primary-color)' }}>{uuid.formatted}</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{uuid.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UUIDGenerator;
