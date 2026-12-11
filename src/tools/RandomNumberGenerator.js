import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';

const RandomNumberGenerator = () => {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(1);
  const [numbers, setNumbers] = useState([]);
  const [history, setHistory] = useState([]);

  const generate = () => {
    const nums = [];
    for (let i = 0; i < count; i++) {
      const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
      nums.push(randomNum);
    }
    setNumbers(nums);
    if (nums.length === 1) {
      setHistory((prev) => [{ number: nums[0], min, max, timestamp: new Date().toLocaleTimeString() }, ...prev].slice(0, 20));
    }
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="tool-container">
      <h2 className="tool-title">🎲 Random Number Generator</h2>
      <p className="tool-description">Generate random numbers within a specified range</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="input-group">
          <label className="input-label">Minimum</label>
          <input
            type="number"
            className="input-field"
            value={min}
            onChange={(e) => setMin(parseInt(e.target.value) || 0)}
          />
        </div>
        <div className="input-group">
          <label className="input-label">Maximum</label>
          <input
            type="number"
            className="input-field"
            value={max}
            onChange={(e) => setMax(parseInt(e.target.value) || 0)}
          />
        </div>
      </div>

      <div className="input-group">
        <label className="input-label">How many numbers to generate?</label>
        <input
          type="number"
          className="input-field"
          value={count}
          onChange={(e) => setCount(Math.max(1, Math.min(100, parseInt(e.target.value) || 1)))}
          min="1"
          max="100"
          style={{ maxWidth: '150px' }}
        />
      </div>

      <button className="btn-primary" onClick={generate}>🎲 Generate</button>

      {numbers.length > 0 && (
        <div className="result-area" style={{ marginTop: '1.5rem' }}>
          <CopyButton text={numbers.join(', ')} />
          <div className="result-label">
            {count === 1 ? 'Random Number' : `${count} Random Numbers`}
          </div>
          {count === 1 ? (
            <div style={{ fontSize: '3rem', fontWeight: 700, textAlign: 'center', color: 'var(--primary-color)' }}>
              {numbers[0]}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {numbers.map((num, i) => (
                <div
                  key={i}
                  style={{
                    padding: '0.75rem 1.25rem',
                    background: 'var(--surface-color)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '1.25rem',
                    fontWeight: 600
                  }}
                >
                  {num}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {history.length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <label className="input-label" style={{ margin: 0 }}>Recent Numbers</label>
            <button className="btn-secondary" onClick={clearHistory} style={{ fontSize: '0.85rem', padding: '0.5rem 0.75rem' }}>
              🗑️ Clear
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {history.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem',
                  background: 'var(--bg-color)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-color)' }}>
                  {item.number}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Range: {item.min}-{item.max} • {item.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RandomNumberGenerator;
