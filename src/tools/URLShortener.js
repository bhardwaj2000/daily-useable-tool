import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';

const URLShortener = () => {
  const [url, setUrl] = useState('');
  const [shortened, setShortened] = useState('');
  const [error, setError] = useState('');

  const shortenURL = () => {
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    try {
      new URL(url);
    } catch {
      setError('Please enter a valid URL (include https://)');
      return;
    }

    setError('');
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = 'notpad.app/';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setShortened(result);
  };

  const clearAll = () => {
    setUrl('');
    setShortened('');
    setError('');
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">🔗 URL Shortener</h2>
      <p className="tool-description">Create short URLs for long links (mock functionality)</p>

      <div className="input-group">
        <label className="input-label">Enter Long URL</label>
        <input
          type="url"
          className="input-field"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/very/long/url/that/needs/shortening"
        />
      </div>

      {error && <div className="error-text">⚠️ {error}</div>}

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button className="btn-primary" onClick={shortenURL}>✂️ Shorten URL</button>
        <button className="btn-secondary" onClick={clearAll}>🗑️ Clear</button>
      </div>

      {shortened && (
        <div className="result-area">
          <CopyButton text={shortened} />
          <div style={{ fontFamily: 'monospace', fontSize: '1.2rem', fontWeight: 600 }}>{shortened}</div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem', marginBottom: 0 }}>
            Note: This is a demo. Real URL shortening requires a backend service.
          </p>
        </div>
      )}
    </div>
  );
};

export default URLShortener;
