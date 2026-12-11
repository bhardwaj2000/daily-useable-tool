import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';

const RegexTester = () => {
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState('g');
  const [testString, setTestString] = useState('');
  const [matches, setMatches] = useState([]);
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState(null);

  const testRegex = () => {
    if (!pattern.trim()) {
      setError('Please enter a regex pattern');
      setMatches([]);
      setIsValid(false);
      return;
    }

    setError('');
    setIsValid(null);

    try {
      const regex = new RegExp(pattern, flags);
      const found = testString.match(regex);

      if (found) {
        setMatches(found.map((m, i) => ({
          match: m,
          index: testString.indexOf(m),
          length: m.length
        })));
        setIsValid(true);
      } else {
        setMatches([]);
        setIsValid(false);
      }
    } catch (err) {
      setError(`Invalid regex: ${err.message}`);
      setMatches([]);
      setIsValid(false);
    }
  };

  const toggleFlag = (flag) => {
    if (flags.includes(flag)) {
      setFlags(flags.replace(flag, ''));
    } else {
      setFlags(flags + flag);
    }
  };

  const commonPatterns = [
    { name: 'Email', pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}' },
    { name: 'URL', pattern: 'https?:\\/\\/[^\\s]+' },
    { name: 'Phone (US)', pattern: '\\(?\\d{3}\\)?[-.]?\\d{3}[-.]?\\d{4}' },
    { name: 'Date (YYYY-MM-DD)', pattern: '\\d{4}-\\d{2}-\\d{2}' },
    { name: 'IP Address', pattern: '\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}' },
    { name: 'Hex Color', pattern: '#[0-9a-fA-F]{6}' }
  ];

  return (
    <div className="tool-container">
      <h2 className="tool-title">✏️ Regex Tester</h2>
      <p className="tool-description">Test and validate regular expressions with real-time matching</p>

      <div className="input-group">
        <label className="input-label">Pattern</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <span style={{ padding: '0.875rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>/</span>
          <input
            type="text"
            className="input-field"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="Enter regex pattern..."
            style={{ fontFamily: 'monospace' }}
          />
          <span style={{ padding: '0.875rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>/</span>
          <input
            type="text"
            className="input-field"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            placeholder="flags"
            style={{ width: '70px', fontFamily: 'monospace' }}
          />
        </div>
      </div>

      <div className="input-group">
        <label className="input-label">Flags</label>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {[
            { flag: 'g', label: 'g', title: 'Global' },
            { flag: 'i', label: 'i', title: 'Case Insensitive' },
            { flag: 'm', label: 'm', title: 'Multiline' },
            { flag: 's', label: 's', title: 'Dotall' },
            { flag: 'u', label: 'u', title: 'Unicode' }
          ].map(({ flag, label, title }) => (
            <button
              key={flag}
              className="btn-secondary"
              onClick={() => toggleFlag(flag)}
              style={flags.includes(flag) ? { background: 'var(--primary-color)', color: 'white', borderColor: 'var(--primary-color)' } : {}}
              title={title}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="input-group">
        <label className="input-label">Test String</label>
        <textarea
          className="input-field"
          value={testString}
          onChange={(e) => setTestString(e.target.value)}
          placeholder="Enter text to test against the pattern..."
          rows={5}
        />
      </div>

      <button className="btn-primary" onClick={testRegex}>🔍 Test Pattern</button>

      {error && (
        <div className="error-text" style={{ color: 'var(--error)', marginTop: '1rem' }}>
          ⚠️ {error}
        </div>
      )}

      {isValid === true && (
        <div style={{ color: 'var(--success)', marginTop: '1rem', fontWeight: 500 }}>
          ✅ Valid pattern - Found {matches.length} match{matches.length !== 1 ? 'es' : ''}
        </div>
      )}

      {isValid === false && (
        <div style={{ color: 'var(--warning)', marginTop: '1rem', fontWeight: 500 }}>
          ⚠️ No matches found
        </div>
      )}

      {matches.length > 0 && (
        <div className="result-area" style={{ marginTop: '1rem' }}>
          <div className="result-label">Matches</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {matches.map((m, i) => (
              <div
                key={i}
                style={{
                  padding: '0.75rem',
                  background: 'var(--surface-color)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <code style={{ fontFamily: 'monospace', color: 'var(--primary-color)' }}>"{m.match}"</code>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Index: {m.index}, Length: {m.length}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="input-group" style={{ marginTop: '2rem' }}>
        <label className="input-label">Common Patterns</label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {commonPatterns.map(({ name, pattern: p }) => (
            <div
              key={name}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem',
                background: 'var(--bg-color)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                cursor: 'pointer'
              }}
              onClick={() => setPattern(p)}
            >
              <span>{name}</span>
              <code style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{p}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RegexTester;
