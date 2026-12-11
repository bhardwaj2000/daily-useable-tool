import React, { useState, useEffect, useRef } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const NotesApp = () => {
  const [notes, setNotes] = useLocalStorage('notpad-notes', []);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const saveTimeoutRef = useRef(null);

  const activeNote = notes.find((n) => n.id === activeNoteId);

  useEffect(() => {
    if (activeNote) {
      setTitle(activeNote.title);
      setContent(activeNote.content);
    }
  }, [activeNoteId]);

  useEffect(() => {
    if (!activeNoteId) return;

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === activeNoteId
            ? { ...n, title: title || 'Untitled', content, updatedAt: new Date().toISOString() }
            : n
        )
      );
    }, 500);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [title, content, activeNoteId, setNotes]);

  const createNote = () => {
    const newNote = {
      id: Date.now(),
      title: 'Untitled',
      content: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
    setTitle('');
    setContent('');
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
    if (activeNoteId === id) {
      setActiveNoteId(null);
      setTitle('');
      setContent('');
    }
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">📝 Notes App</h2>
      <p className="tool-description">Quick notes with auto-save functionality</p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <button className="btn-primary" onClick={createNote}>➕ New Note</button>
        {activeNoteId && (
          <input
            type="text"
            className="input-field"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            style={{ flex: 1 }}
          />
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '1.5rem', minHeight: '400px' }}>
        <div>
          <input
            type="text"
            className="input-field"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes..."
            style={{ marginBottom: '1rem' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '350px', overflowY: 'auto' }}>
            {filteredNotes.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '1rem' }}>
                No notes yet
              </p>
            ) : (
              filteredNotes.map((note) => (
                <div
                  key={note.id}
                  onClick={() => setActiveNoteId(note.id)}
                  style={{
                    padding: '0.875rem',
                    background: activeNoteId === note.id ? 'var(--primary-color)' : 'var(--bg-color)',
                    color: activeNoteId === note.id ? 'white' : 'var(--text-color)',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    border: '1px solid var(--border-color)',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                    {note.title || 'Untitled'}
                  </div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>
                    {formatDate(note.updatedAt)}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div>
          {activeNoteId ? (
            <textarea
              className="input-field"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start typing your note..."
              style={{ minHeight: '350px', resize: 'vertical' }}
            />
          ) : (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '350px',
              background: 'var(--bg-color)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--text-secondary)'
            }}>
              Select a note or create a new one
            </div>
          )}
        </div>
      </div>

      {activeNoteId && (
        <button
          className="btn-secondary"
          onClick={() => deleteNote(activeNoteId)}
          style={{ marginTop: '1rem', color: 'var(--error)', borderColor: 'var(--error)' }}
        >
          🗑️ Delete Note
        </button>
      )}
    </div>
  );
};

export default NotesApp;
