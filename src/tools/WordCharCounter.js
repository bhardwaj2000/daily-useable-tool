import React, { useState, useEffect } from 'react';
import CopyButton from '../components/CopyButton';

const WordCharCounter = () => {
  const [text, setText] = useState('');
  const [stats, setStats] = useState({
    characters: 0,
    charactersNoSpaces: 0,
    words: 0,
    sentences: 0,
    paragraphs: 0,
    paragraphsWithText: 0,
    vowels: 0,
    consonants: 0,
    specialChars: 0,
    digits: 0
  });

  useEffect(() => {
    if (!text) {
      setStats({
        characters: 0,
        charactersNoSpaces: 0,
        words: 0,
        sentences: 0,
        paragraphs: 0,
        paragraphsWithText: 0,
        vowels: 0,
        consonants: 0,
        specialChars: 0,
        digits: 0
      });
      return;
    }

    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, '').length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim()).length;
    const paragraphs = text.split(/\n\n+/).length;
    const paragraphsWithText = text.split(/\n\n+/).filter((p) => p.trim()).length;

    const vowels = (text.match(/[aeiouAEIOU]/g) || []).length;
    const consonants = (text.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g) || []).length;
    const digits = (text.match(/\d/g) || []).length;
    const specialChars = (text.match(/[^a-zA-Z0-9\s]/g) || []).length;

    setStats({
      characters,
      charactersNoSpaces,
      words,
      sentences,
      paragraphs,
      paragraphsWithText,
      vowels,
      consonants,
      specialChars,
      digits
    });
  }, [text]);

  const readingTime = Math.ceil(stats.words / 200);
  const speakingTime = Math.ceil(stats.words / 150);

  const clearText = () => setText('');

  return (
    <div className="tool-container">
      <h2 className="tool-title">🔢 Word & Character Counter</h2>
      <p className="tool-description">Count words, characters, sentences, and paragraphs</p>

      <div className="input-group">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <label className="input-label" style={{ margin: 0 }}>Enter Text</label>
          <button className="btn-secondary" onClick={clearText} style={{ fontSize: '0.85rem', padding: '0.5rem 0.75rem' }}>
            🗑️ Clear
          </button>
        </div>
        <textarea
          className="input-field"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste your text here..."
          style={{ minHeight: '200px', resize: 'vertical' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <StatCard label="Characters" value={stats.characters.toLocaleString()} />
        <StatCard label="No Spaces" value={stats.charactersNoSpaces.toLocaleString()} />
        <StatCard label="Words" value={stats.words.toLocaleString()} />
        <StatCard label="Sentences" value={stats.sentences.toLocaleString()} />
        <StatCard label="Paragraphs" value={`${stats.paragraphsWithText}/${stats.paragraphs}`} />
        <StatCard label="Reading Time" value={`${readingTime} min`} />
      </div>

      <div style={{
        padding: '1.5rem',
        background: 'var(--bg-color)',
        borderRadius: 'var(--radius-md)',
        border: '1px dashed var(--border-color)',
        marginBottom: '1.5rem'
      }}>
        <div style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Reading Stats</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Reading Time</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--primary-color)' }}>{readingTime} min</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>@ 200 wpm</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Speaking Time</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--warning)' }}>{speakingTime} min</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>@ 150 wpm</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
        <StatCard label="Vowels" value={stats.vowels} />
        <StatCard label="Consonants" value={stats.consonants} />
        <StatCard label="Digits" value={stats.digits} />
        <StatCard label="Special Chars" value={stats.specialChars} />
      </div>

      <div className="result-area" style={{ marginTop: '1.5rem' }}>
        <CopyButton text={text} />
        <div className="result-label">Full Text</div>
        <div style={{ fontFamily: 'monospace', fontSize: '0.85rem', whiteSpace: 'pre-wrap' }}>{text || '(empty)'}</div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value }) => (
  <div style={{
    background: 'var(--bg-color)',
    padding: '1rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-color)',
    textAlign: 'center'
  }}>
    <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--primary-color)' }}>{value}</div>
    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{label}</div>
  </div>
);

export default WordCharCounter;
