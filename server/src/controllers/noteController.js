import { Note } from '../models/Note.js';

export const getNotes = async (req, res, next) => {
  try {
    const notes = await Note.find().sort({ isPinned: -1, updatedAt: -1 });
    res.json(notes);
  } catch (error) {
    next(error);
  }
};

export const createNote = async (req, res, next) => {
  try {
    const { title, content, color, isPinned } = req.body;

    const note = await Note.create({
      title: title?.trim() || 'Untitled Note',
      content: content?.trim() || '',
      color,
      isPinned: Boolean(isPinned)
    });

    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
};

export const updateNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, color, isPinned } = req.body;

    const updatedNote = await Note.findByIdAndUpdate(
      id,
      {
        ...(title !== undefined ? { title: title.trim() || 'Untitled Note' } : {}),
        ...(content !== undefined ? { content: content.trim() } : {}),
        ...(color !== undefined ? { color } : {}),
        ...(isPinned !== undefined ? { isPinned } : {})
      },
      { new: true, runValidators: true }
    );

    if (!updatedNote) {
      return res.status(404).json({ message: 'Note not found' });
    }

    return res.json(updatedNote);
  } catch (error) {
    return next(error);
  }
};

export const deleteNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await Note.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Note not found' });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};
