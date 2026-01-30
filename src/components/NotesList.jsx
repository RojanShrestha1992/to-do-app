import React from 'react';
import NoteItem from './NoteItem';
import { motion } from "motion/react";

const NotesList = ({ notes, deleteNote }) => {
  if (!notes || notes.length === 0)
    return <p className="font-semibold mt-5 text-gray-700">No notes found. Consider adding some!</p>;

  return (
    <motion.div
      className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {notes.map((note) => (
        <NoteItem note={note} key={note.id} deleteNote={deleteNote} />
      ))}
    </motion.div>
  );
};

export default NotesList;
