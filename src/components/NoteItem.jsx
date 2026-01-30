import React from "react";
import { motion } from "motion/react";

const NoteItem = ({ note, deleteNote }) => {
  return (
    <motion.div
      className="bg-white p-5 rounded-lg shadow-md flex flex-col justify-between hover:shadow-lg transition-shadow"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Content */}
      <div className="space-y-3">
        {/* Title */}
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">
            Title
          </p>
          <h3 className="font-semibold text-lg text-gray-800">
            {note.title}
          </h3>
        </div>

        {/* Details */}
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">
            Details
          </p>
          <p className="text-gray-700 mt-1 leading-relaxed">
            {note.content}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center mt-4">
        <small className="text-gray-500">
          {new Date(note.createdAt).toLocaleDateString()}
        </small>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => deleteNote(note.id)}
          className="bg-red-600 text-white px-4 py-1 rounded-md shadow hover:bg-red-700 transition-colors"
        >
          Delete
        </motion.button>
      </div>
    </motion.div>
  );
};

export default NoteItem;
