import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';

const AgeCalculator = () => {
  const [birthDate, setBirthDate] = useState('');
  const [results, setResults] = useState(null);

  const calculateAge = () => {
    if (!birthDate) return;

    const today = new Date();
    const birth = new Date(birthDate);

    if (birth > today) {
      alert('Birth date cannot be in the future');
      return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.floor((today - birth) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    const totalSeconds = totalMinutes * 60;

    const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < today) {
      nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
    }
    const daysUntilBirthday = Math.floor((nextBirthday - today) / (1000 * 60 * 60 * 24));

    const birthDayOfWeek = birth.toLocaleDateString('en-US', { weekday: 'long' });

    setResults({
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalMonths,
      totalHours: totalHours.toLocaleString(),
      totalMinutes: totalMinutes.toLocaleString(),
      totalSeconds: totalSeconds.toLocaleString(),
      daysUntilBirthday,
      birthDayOfWeek
    });
  };

  const getZodiacSign = (birth) => {
    const month = birth.getMonth() + 1;
    const day = birth.getDate();
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return '♈ Aries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return '♉ Taurus';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return '♊ Gemini';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return '♋ Cancer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return '♌ Leo';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return '♍ Virgo';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return '♎ Libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return '♏ Scorpio';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return '♐ Sagittarius';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return '♑ Capricorn';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return '♒ Aquarius';
    return '♓ Pisces';
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">🎂 Age Calculator</h2>
      <p className="tool-description">Calculate your exact age in years, months, days and more</p>

      <div className="input-group">
        <label className="input-label">Enter Birth Date</label>
        <input
          type="date"
          className="input-field"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          style={{ maxWidth: '250px' }}
        />
      </div>

      <button className="btn-primary" onClick={calculateAge}>📅 Calculate Age</button>

      {results && (
        <div style={{ marginTop: '2rem' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            <ResultCard label="Years" value={results.years} />
            <ResultCard label="Months" value={results.months} />
            <ResultCard label="Days" value={results.days} />
            <ResultCard label="Total Days" value={results.totalDays.toLocaleString()} />
            <ResultCard label="Total Weeks" value={results.totalWeeks.toLocaleString()} />
            <ResultCard label="Total Months" value={results.totalMonths.toLocaleString()} />
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>More Details</h3>
            <div style={{
              background: 'var(--bg-color)',
              padding: '1.5rem',
              borderRadius: 'var(--radius-md)',
              border: '1px dashed var(--border-color)'
            }}>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Born on:</strong> {new Date(birthDate).toLocaleDateString('en-US', {
                  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                })}
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Day of birth:</strong> {results.birthDayOfWeek}
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Zodiac Sign:</strong> {birthDate ? getZodiacSign(new Date(birthDate)) : ''}
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Days until next birthday:</strong> {results.daysUntilBirthday}
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Total Hours:</strong> {results.totalHours}
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Total Minutes:</strong> {results.totalMinutes}
              </p>
              <p>
                <strong>Total Seconds:</strong> {results.totalSeconds}
              </p>
            </div>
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
    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary-color)' }}>{value}</div>
    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{label}</div>
  </div>
);

export default AgeCalculator;
