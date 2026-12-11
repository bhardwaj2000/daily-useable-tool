import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';

const Base64Codec = () => {
  const [mode, setMode] = useState('encode');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const process = () => {
    if (!input.trim()) {
      setError('Please enter text to process');
      setOutput('');
      return;
    }

    setError('');

    try {
      if (mode === 'encode') {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input.trim()))));
      }
    } catch (err) {
      setError(`Invalid input for ${mode === 'encode' ? 'encoding' : 'decoding'}: ${err.message}`);
      setOutput('');
    }
  };

  const swap = () => {
    setMode(mode === 'encode' ? 'decode' : 'encode');
    setInput(output);
    setOutput('');
    setError('');
  };

  const clearAll = () => {
    setInput('');
    setOutput('');
    setError('');
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">🔣 Base64 Encoder/Decoder</h2>
      <p className="tool-description">Encode or decode text to/from Base64 format</p>

      <div className="input-group">
        <label className="input-label">Mode</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className={mode === 'encode' ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setMode('encode')}
            style={mode === 'encode' ? { background: 'var(--success)', borderColor: 'var(--success)' } : {}}
          >
            🔒 Encode
          </button>
          <button
            className={mode === 'decode' ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setMode('decode')}
            style={mode === 'decode' ? { background: 'var(--warning)', borderColor: 'var(--warning)' } : {}}
          >
            🔓 Decode
          </button>
        </div>
      </div>

      <div className="input-group">
        <label className="input-label">{mode === 'encode' ? 'Text to Encode' : 'Base64 to Decode'}</label>
        <textarea
          className="input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === 'encode' ? 'Enter text to encode...' : 'Enter Base64 string to decode...'}
          rows={5}
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <button className="btn-primary" onClick={process}>
          {mode === 'encode' ? '🔒 Encode' : '🔓 Decode'}
        </button>
        <button className="btn-secondary" onClick={swap}>⇅ Swap</button>
        <button className="btn-secondary" onClick={clearAll}>🗑️ Clear</button>
      </div>

      {error && (
        <div className="error-text" style={{ color: 'var(--error)', marginTop: '1rem' }}>
          ⚠️ {error}
        </div>
      )}

      {output && (
        <div className="result-area">
          <CopyButton text={output} />
          <div className="result-label">{mode === 'encode' ? 'Encoded' : 'Decoded'}</div>
          <div style={{ fontFamily: 'monospace', wordBreak: 'break-all', whiteSpace: 'pre-wrap' }}>{output}</div>
        </div>
      )}
    </div>
  );
};

export default Base64Codec;
