import React, { useState, useRef } from 'react';
import CopyButton from '../components/CopyButton';

const ImageBase64 = () => {
  const [image, setImage] = useState(null);
  const [imageName, setImageName] = useState('');
  const [base64, setBase64] = useState('');
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const processFile = (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setError('');
    setImageName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      setBase64(e.target.result.split(',')[1]);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    processFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const clearAll = () => {
    setImage(null);
    setImageName('');
    setBase64('');
    setPreview('');
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">🖼️ Image to Base64</h2>
      <p className="tool-description">Convert images to Base64 strings for embedding</p>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        style={{
          border: `2px dashed ${isDragging ? 'var(--primary-color)' : 'var(--border-color)'}`,
          borderRadius: 'var(--radius-lg)',
          padding: '2rem',
          textAlign: 'center',
          background: isDragging ? 'var(--accent-tertiary)' : 'var(--bg-color)',
          transition: 'all 0.2s',
          marginBottom: '1.5rem',
          cursor: 'pointer'
        }}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📁</div>
        <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
          Drag & drop an image or click to browse
        </div>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Supports JPG, PNG, GIF, WebP • Max 5MB
        </div>
      </div>

      {error && (
        <div className="error-text" style={{ color: 'var(--error)', marginBottom: '1rem' }}>
          ⚠️ {error}
        </div>
      )}

      {preview && (
        <>
          <div style={{ marginBottom: '1.5rem' }}>
            <label className="input-label">Image Preview</label>
            <div style={{
              padding: '1rem',
              background: 'var(--bg-color)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              textAlign: 'center'
            }}>
              <img
                src={preview}
                alt="Preview"
                style={{
                  maxWidth: '100%',
                  maxHeight: '300px',
                  borderRadius: 'var(--radius-md)'
                }}
              />
              <div style={{ marginTop: '0.75rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {imageName}
              </div>
            </div>
          </div>

          <div className="result-area" style={{ position: 'relative' }}>
            <CopyButton text={base64} />
            <div className="result-label">Base64 String ({base64.length} characters)</div>
            <div style={{
              fontFamily: 'monospace',
              fontSize: '0.8rem',
              wordBreak: 'break-all',
              maxHeight: '150px',
              overflowY: 'auto',
              padding: '0.5rem',
              background: 'var(--surface-color)',
              borderRadius: 'var(--radius-sm)'
            }}>
              {base64}
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <label className="input-label">HTML Image Tag</label>
            <div className="result-area">
              <CopyButton text={`<img src="data:image/png;base64,${base64}" alt="Image" />`} />
              <code style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>
                {`<img src="data:image/png;base64,${base64.substring(0, 50)}..." alt="Image" />`}
              </code>
            </div>
          </div>
        </>
      )}

      <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
        <button className="btn-secondary" onClick={clearAll}>🗑️ Clear</button>
      </div>
    </div>
  );
};

export default ImageBase64;
