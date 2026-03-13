import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 }
};

export default function NoteCard({ note, onDelete, onTogglePin, onChange }) {
  return (
    <motion.article
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      transition={{ duration: 0.25 }}
      className="note-card"
      style={{ backgroundColor: note.color }}
    >
      <input
        className="note-title"
        value={note.title}
        onChange={(event) => onChange(note._id, 'title', event.target.value)}
      />
      <textarea
        className="note-content"
        value={note.content}
        onChange={(event) => onChange(note._id, 'content', event.target.value)}
        placeholder="Write your thoughts here..."
      />

      <div className="note-footer">
        <input
          type="color"
          value={note.color}
          onChange={(event) => onChange(note._id, 'color', event.target.value)}
          aria-label="Pick note color"
        />
        <button onClick={() => onTogglePin(note)} className="ghost-btn">
          {note.isPinned ? 'Unpin' : 'Pin'}
        </button>
        <button onClick={() => onDelete(note._id)} className="danger-btn">
          Delete
        </button>
      </div>
    </motion.article>
  );
}
