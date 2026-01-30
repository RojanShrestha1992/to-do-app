import React from "react";
import { motion } from "motion/react"

const NoteItem = ({ note, deleteNote }) => {
  return (
    <div className="p-5 border border-white m-3 flex justify-between">
        <div>
      <span>
        <small>Title</small>
        <h3 className="font-bold">{note.title}</h3>
      </span>
      <span>
        <small>Details</small>
        <p className="font-semibold">{note.content}</p>
      </span>
      <small>{new Date(note.createdAt).toLocaleDateString()}</small>
    </div>
      <motion.button
         whileHover={{scale:1.02}}
      whileTap={{scale:0.95}}
      className="bg-red-600 rounded-md text-white cursor-pointer px-9 py-1" onClick={() => deleteNote(note.id)}>Delete</motion.button>
    </div>
  );
};

export default NoteItem;
