import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

const QRCodeGenerator = () => {
  const [data, setData] = useState('');
  const [size, setSize] = useState(200);
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [errorLevel, setErrorLevel] = useState('M');

  return (
    <div className="tool-container">
      <h2 className="tool-title">📱 QR Code Generator</h2>
      <p className="tool-description">Generate QR codes for text, URLs, or any data</p>

      <div className="input-group">
        <label className="input-label">Content (URL or Text)</label>
        <textarea
          className="input-field"
          value={data}
          onChange={(e) => setData(e.target.value)}
          placeholder="Enter URL or text to encode..."
          rows={4}
        />
      </div>

      <div className="input-group">
        <label className="input-label">Size: {size}px</label>
        <input
          type="range"
          min="100"
          max="400"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="input-field"
          style={{ padding: 0 }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          <span>100px</span>
          <span>400px</span>
        </div>
      </div>

      <div className="input-group">
        <label className="input-label">Error Correction Level</label>
        <select className="input-field" value={errorLevel} onChange={(e) => setErrorLevel(e.target.value)}>
          <option value="L">L - Low (7%)</option>
          <option value="M">M - Medium (15%)</option>
          <option value="Q">Q - Quartile (25%)</option>
          <option value="H">H - High (30%)</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="input-group">
          <label className="input-label">Foreground Color</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              style={{ width: 50, height: 44, padding: 0, border: 'none', cursor: 'pointer' }}
            />
            <input
              type="text"
              className="input-field"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              style={{ flex: 1 }}
            />
          </div>
        </div>
        <div className="input-group">
          <label className="input-label">Background Color</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              style={{ width: 50, height: 44, padding: 0, border: 'none', cursor: 'pointer' }}
            />
            <input
              type="text"
              className="input-field"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              style={{ flex: 1 }}
            />
          </div>
        </div>
      </div>

      {data ? (
        <div style={{
          marginTop: '2rem',
          padding: '2rem',
          background: bgColor,
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <QRCodeSVG
            value={data}
            size={size}
            fgColor={fgColor}
            bgColor={bgColor}
            level={errorLevel}
            includeMargin={false}
          />
        </div>
      ) : (
        <div style={{
          marginTop: '2rem',
          padding: '3rem',
          background: 'var(--bg-color)',
          borderRadius: 'var(--radius-md)',
          textAlign: 'center',
          color: 'var(--text-secondary)'
        }}>
          Enter content above to generate QR code
        </div>
      )}
    </div>
  );
};

export default QRCodeGenerator;
