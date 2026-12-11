import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';

const CONVERSIONS = {
  length: {
    units: ['Meters', 'Kilometers', 'Centimeters', 'Millimeters', 'Miles', 'Yards', 'Feet', 'Inches'],
    baseMultiplier: 1,
    multipliers: {
      meters: 1,
      kilometers: 1000,
      centimeters: 0.01,
      millimeters: 0.001,
      miles: 1609.344,
      yards: 0.9144,
      feet: 0.3048,
      inches: 0.0254
    }
  },
  weight: {
    units: ['Kilograms', 'Grams', 'Milligrams', 'Pounds', 'Ounces', 'Tons'],
    multipliers: {
      kilograms: 1,
      grams: 0.001,
      milligrams: 0.000001,
      pounds: 0.453592,
      ounces: 0.0283495,
      tons: 1000
    }
  },
  temperature: {
    units: ['Celsius', 'Fahrenheit', 'Kelvin'],
    special: true
  }
};

const UnitConverter = () => {
  const [category, setCategory] = useState('length');
  const [inputValue, setInputValue] = useState('');
  const [fromUnit, setFromUnit] = useState('Meters');
  const [toUnit, setToUnit] = useState('Kilometers');
  const [result, setResult] = useState('');

  const convert = () => {
    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setResult('');
      return;
    }

    let converted;

    if (category === 'temperature') {
      converted = convertTemperature(value, fromUnit, toUnit);
    } else {
      const multipliers = CONVERSIONS[category].multipliers;
      const baseValue = value * multipliers[fromUnit.toLowerCase()];
      converted = baseValue / multipliers[toUnit.toLowerCase()];
    }

    setResult(`${converted.toFixed(6).replace(/\.?0+$/, '')} ${toUnit}`);
  };

  const convertTemperature = (value, from, to) => {
    let celsius;
    switch (from) {
      case 'Celsius': celsius = value; break;
      case 'Fahrenheit': celsius = (value - 32) * 5 / 9; break;
      case 'Kelvin': celsius = value - 273.15; break;
      default: celsius = value;
    }

    switch (to) {
      case 'Celsius': return celsius;
      case 'Fahrenheit': return celsius * 9 / 5 + 32;
      case 'Kelvin': return celsius + 273.15;
      default: return celsius;
    }
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">⚖️ Unit Converter</h2>
      <p className="tool-description">Convert between length, weight, and temperature units</p>

      <div className="input-group">
        <label className="input-label">Category</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['length', 'weight', 'temperature'].map((cat) => (
            <button
              key={cat}
              className={category === cat ? 'btn-primary' : 'btn-secondary'}
              onClick={() => {
                setCategory(cat);
                setResult('');
                const catData = CONVERSIONS[cat];
                setFromUnit(catData.units[0]);
                setToUnit(catData.units[1] || catData.units[0]);
              }}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="input-group">
        <label className="input-label">From</label>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <input
            type="number"
            className="input-field"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter value"
            style={{ width: '150px' }}
          />
          <select className="input-field" value={fromUnit} onChange={(e) => setFromUnit(e.target.value)} style={{ width: '180px' }}>
            {CONVERSIONS[category].units.map((unit) => (
              <option key={unit} value={unit}>{unit}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="input-group">
        <label className="input-label">To</label>
        <select className="input-field" value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
          {CONVERSIONS[category].units.map((unit) => (
            <option key={unit} value={unit}>{unit}</option>
          ))}
        </select>
      </div>

      <button className="btn-primary" onClick={convert}>🔄 Convert</button>

      {result && (
        <div className="result-area">
          <CopyButton text={result} />
          <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{result}</div>
        </div>
      )}
    </div>
  );
};

export default UnitConverter;
