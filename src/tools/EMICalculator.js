import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';

const EMICalculator = () => {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [tenureType, setTenureType] = useState('years');
  const [results, setResults] = useState(null);

  const calculateEMI = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 12 / 100;
    const n = parseFloat(tenure) * (tenureType === 'years' ? 12 : 1);

    if (!p || !r || !n || p <= 0 || r <= 0 || n <= 0) {
      return;
    }

    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - p;

    setResults({
      emi: emi.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      principal: p.toFixed(2),
      tenureMonths: n
    });
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(value);
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">💰 EMI Calculator</h2>
      <p className="tool-description">Calculate Equated Monthly Installments for loans</p>

      <div className="input-group">
        <label className="input-label">Principal Amount (₹)</label>
        <input
          type="number"
          className="input-field"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
          placeholder="Enter loan amount"
          min="0"
        />
      </div>

      <div className="input-group">
        <label className="input-label">Interest Rate (% per annum)</label>
        <input
          type="number"
          className="input-field"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          placeholder="Enter interest rate"
          step="0.1"
          min="0"
        />
      </div>

      <div className="input-group">
        <label className="input-label">Loan Tenure</label>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <input
            type="number"
            className="input-field"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            placeholder="Enter tenure"
            min="1"
            style={{ flex: 1 }}
          />
          <select className="input-field" value={tenureType} onChange={(e) => setTenureType(e.target.value)} style={{ width: '120px' }}>
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>
      </div>

      <button className="btn-primary" onClick={calculateEMI}>🧮 Calculate EMI</button>

      {results && (
        <div style={{ marginTop: '2rem' }}>
          <div style={{
            background: 'var(--primary-color)',
            padding: '1.5rem',
            borderRadius: 'var(--radius-md)',
            color: 'white',
            textAlign: 'center',
            marginBottom: '1.5rem'
          }}>
            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Monthly EMI</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>₹{parseFloat(results.emi).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            <ResultCard label="Principal Amount" value={formatCurrency(parseFloat(results.principal))} />
            <ResultCard label="Total Interest" value={formatCurrency(parseFloat(results.totalInterest))} />
            <ResultCard label="Total Payment" value={formatCurrency(parseFloat(results.totalPayment))} />
            <ResultCard label="Tenure" value={`${results.tenureMonths} months`} />
          </div>

          <div className="result-area" style={{ marginTop: '1.5rem' }}>
            <CopyButton text={`EMI: ₹${parseFloat(results.emi).toLocaleString('en-IN', { minimumFractionDigits: 2 })} | Principal: ₹${parseFloat(results.principal).toLocaleString('en-IN', { minimumFractionDigits: 2 })} | Total Interest: ₹${parseFloat(results.totalInterest).toLocaleString('en-IN', { minimumFractionDigits: 2 })} | Total Payment: ₹${parseFloat(results.totalPayment).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`} />
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: '0.85rem' }}>
{`EMI: ₹${parseFloat(results.emi).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
Principal: ₹${parseFloat(results.principal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
Total Interest: ₹${parseFloat(results.totalInterest).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
Total Payment: ₹${parseFloat(results.totalPayment).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
Tenure: ${results.tenureMonths} months`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

const ResultCard = ({ label, value }) => (
  <div style={{
    background: 'var(--bg-color)',
    padding: '1.25rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-color)',
    textAlign: 'center'
  }}>
    <div style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{label}</div>
    <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{value}</div>
  </div>
);

export default EMICalculator;
