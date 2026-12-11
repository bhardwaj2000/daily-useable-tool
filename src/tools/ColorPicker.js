import React, { useState, useCallback } from 'react';
import CopyButton from '../components/CopyButton';

const COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
  '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
  '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
  '#ec4899', '#f43f5e', '#78716c', '#0f172a', '#64748b'
];

const ColorPicker = () => {
  const [color, setColor] = useState('#6366f1');
  const [palette, setPalette] = useState([]);
  const [mode, setMode] = useState('complementary');

  const generatePalette = useCallback(() => {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);

    let paletteColors = [];

    switch (mode) {
      case 'complementary':
        paletteColors = [
          color,
          `#${intToHex(r)},${intToHex(g)},${intToHex(b)}`.split(',').map(c => c).join(','),
          `#${intToHex(255 - r)},${intToHex(255 - g)},${intToHex(255 - b)}`,
          adjustBrightness(color, 30),
          adjustBrightness(color, -30),
          adjustBrightness(color, 60),
          adjustBrightness(color, -60)
        ];
        break;
      case 'triadic':
        paletteColors = [
          color,
          rotateHue(color, 120),
          rotateHue(color, 240),
          adjustBrightness(color, 20),
          adjustBrightness(color, -20),
          adjustBrightness(rotateHue(color, 120), 20),
          adjustBrightness(rotateHue(color, 240), -20)
        ];
        break;
      case 'analogous':
        paletteColors = [
          rotateHue(color, -60),
          rotateHue(color, -30),
          color,
          rotateHue(color, 30),
          rotateHue(color, 60),
          rotateHue(color, 90),
          adjustBrightness(color, 40)
        ];
        break;
      case 'monochromatic':
        paletteColors = [
          adjustBrightness(color, 60),
          adjustBrightness(color, 40),
          adjustBrightness(color, 20),
          color,
          adjustBrightness(color, -20),
          adjustBrightness(color, -40),
          adjustBrightness(color, -60)
        ];
        break;
      default:
        paletteColors = [color];
    }

    setPalette(paletteColors.filter(Boolean));
  }, [color, mode]);

  const adjustBrightness = (hex, percent) => {
    const h = hex.replace('#', '');
    const r = Math.max(0, Math.min(255, parseInt(h.substr(0, 2), 16) + (percent * 2.55)));
    const g = Math.max(0, Math.min(255, parseInt(h.substr(2, 2), 16) + (percent * 2.55)));
    const b = Math.max(0, Math.min(255, parseInt(h.substr(4, 2), 16) + (percent * 2.55)));
    return `#${intToHex(r)}${intToHex(g)}${intToHex(b)}`;
  };

  const rotateHue = (hex, degrees) => {
    const h = hex.replace('#', '');
    const r = parseInt(h.substr(0, 2), 16) / 255;
    const g = parseInt(h.substr(2, 2), 16) / 255;
    const b = parseInt(h.substr(4, 2), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let hVal = 0;
    let sVal = max === min ? 0 : (max - min) / max;
    let lVal = max / 2;

    if (max === min) {
      hVal = 0;
    } else {
      switch (max) {
        case r: hVal = ((g - b) / (max - min) + (g < b ? 6 : 0)) / 6; break;
        case g: hVal = ((b - r) / (max - min) + 2) / 6; break;
        case b: hVal = ((r - g) / (max - min) + 4) / 6; break;
        default: break;
      }
    }

    hVal += degrees / 360;
    if (hVal < 0) hVal += 1;
    if (hVal > 1) hVal -= 1;

    let newR, newG, newB;
    if (sVal === 0) {
      newR = newG = newB = lVal;
    } else {
      const hue2rgb = (p, q, t) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1/6) return p + (q - p) * 6 * t;
        if (t < 1/2) return q;
        if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
        return p;
      };

      const q = lVal < 0.5 ? lVal * (1 + sVal) : lVal + sVal - lVal * sVal;
      const p = 2 * lVal - q;
      newR = hue2rgb(p, q, hVal + 1/3);
      newG = hue2rgb(p, q, hVal);
      newB = hue2rgb(p, q, hVal - 1/3);
    }

    return `#${intToHex(Math.round(newR * 255))}${intToHex(Math.round(newG * 255))}${intToHex(Math.round(newB * 255))}`;
  };

  const intToHex = (n) => {
    const hex = Math.max(0, Math.min(255, Math.round(n))).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  const colorFormats = {
    HEX: color,
    RGB: `rgb(${parseInt(color.substr(1, 2), 16)}, ${parseInt(color.substr(3, 2), 16)}, ${parseInt(color.substr(5, 2), 16)})`,
    HSL: rgbToHsl(color)
  };

  function rgbToHsl(hex) {
    const r = parseInt(hex.substr(1, 2), 16) / 255;
    const g = parseInt(hex.substr(3, 2), 16) / 255;
    const b = parseInt(hex.substr(5, 2), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
        default: break;
      }
    }

    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  }

  return (
    <div className="tool-container">
      <h2 className="tool-title">🎨 Color Picker</h2>
      <p className="tool-description">Pick colors and generate harmonious color palettes</p>

      <div className="input-group">
        <label className="input-label">Pick a Color</label>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            style={{ width: 80, height: 60, padding: 0, border: 'none', cursor: 'pointer', borderRadius: 'var(--radius-md)' }}
          />
          <input
            type="text"
            className="input-field"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            style={{ flex: 1 }}
          />
        </div>
      </div>

      <div className="input-group">
        <label className="input-label">Palette Mode</label>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {['complementary', 'triadic', 'analogous', 'monochromatic'].map((m) => (
            <button
              key={m}
              className={mode === m ? 'btn-primary' : 'btn-secondary'}
              onClick={() => setMode(m)}
              style={mode === m ? { background: color, borderColor: color } : {}}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <button className="btn-primary" onClick={generatePalette}>🎨 Generate Palette</button>

      <div style={{ marginTop: '1.5rem' }}>
        <label className="input-label">Color Formats</label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {Object.entries(colorFormats).map(([format, value]) => (
            <div key={format} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ width: '50px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{format}</span>
              <code style={{ flex: 1, padding: '0.5rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-sm)' }}>{value}</code>
              <CopyButton text={value} />
            </div>
          ))}
        </div>
      </div>

      {palette.length > 0 && (
        <div className="input-group">
          <label className="input-label">Generated Palette</label>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {palette.map((c, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    background: c,
                    borderRadius: 'var(--radius-md)',
                    border: '2px solid var(--border-color)',
                    cursor: 'pointer',
                    transition: 'transform 0.2s'
                  }}
                  onClick={() => setColor(c)}
                  title="Click to select"
                />
                <div style={{ fontSize: '0.7rem', marginTop: '0.25rem', color: 'var(--text-secondary)' }}>{c}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="input-group">
        <label className="input-label">Preset Colors</label>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {COLORS.map((c) => (
            <div
              key={c}
              style={{
                width: '36px',
                height: '36px',
                background: c,
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                border: color === c ? '3px solid var(--text-color)' : '2px solid transparent',
                transition: 'transform 0.2s, border-color 0.2s'
              }}
              onClick={() => setColor(c)}
              title={c}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;
