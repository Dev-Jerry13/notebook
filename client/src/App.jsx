import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import NoteCard from './components/NoteCard';
import { noteService } from './services/noteService';

const initialForm = {
  title: '',
  content: '',
  color: '#fff9db',
  isPinned: false
};

export default function App() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadNotes = async () => {
      try {
        setLoading(true);
        const data = await noteService.getNotes();
        setNotes(data);
      } catch {
        setError('Unable to load notes. Is the API running?');
      } finally {
        setLoading(false);
      }
    };

    loadNotes();
  }, []);

  const sortedNotes = useMemo(
    () => [...notes].sort((a, b) => Number(b.isPinned) - Number(a.isPinned)),
    [notes]
  );

  const createNote = async (event) => {
    event.preventDefault();

    try {
      const newNote = await noteService.createNote(form);
      setNotes((prev) => [newNote, ...prev]);
      setForm(initialForm);
      setError('');
    } catch {
      setError('Could not create note.');
    }
  };

  const updateField = async (id, field, value) => {
    const previous = notes;
    const optimistic = notes.map((note) => (note._id === id ? { ...note, [field]: value } : note));
    setNotes(optimistic);

    try {
      await noteService.updateNote(id, { [field]: value });
    } catch {
      setNotes(previous);
      setError('Auto-save failed.');
    }
  };

  const togglePin = async (note) => {
    await updateField(note._id, 'isPinned', !note.isPinned);
  };

  const removeNote = async (id) => {
    const previous = notes;
    setNotes((prev) => prev.filter((note) => note._id !== id));

    try {
      await noteService.deleteNote(id);
    } catch {
      setNotes(previous);
      setError('Delete failed.');
    }
  };

  return (
    <div className="app-shell">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="hero"
      >
        <h1>Notebook</h1>
        <p>No login. Just capture ideas instantly.</p>
      </motion.header>

      <motion.form layout onSubmit={createNote} className="compose-card">
        <input
          value={form.title}
          onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
          placeholder="Title"
        />
        <textarea
          value={form.content}
          onChange={(event) => setForm((prev) => ({ ...prev, content: event.target.value }))}
          placeholder="Take a note..."
          rows={4}
        />
        <div className="compose-footer">
          <input
            type="color"
            value={form.color}
            onChange={(event) => setForm((prev) => ({ ...prev, color: event.target.value }))}
            aria-label="Pick note color"
          />
          <button type="submit">Add Note</button>
        </div>
      </motion.form>

      {error ? <p className="error-msg">{error}</p> : null}
      {loading ? <p className="muted">Loading notes...</p> : null}

      <motion.section layout className="notes-grid">
        <AnimatePresence>
          {sortedNotes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onDelete={removeNote}
              onTogglePin={togglePin}
              onChange={updateField}
            />
          ))}
        </AnimatePresence>
      </motion.section>
    </div>
  );
}
