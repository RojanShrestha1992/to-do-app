import React, { useState } from "react";
import { motion } from "motion/react";

const NoteForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    onAdd({
      id: crypto.randomUUID(),
      title,
      content,
      createdAt: new Date(),
    });

    setTitle("");
    setContent("");
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start bg-white p-6 rounded-lg shadow-md mb-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Enter Task Title"
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Write your note details"
          className="border border-gray-300 rounded-md px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition h-32"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-blue-500 text-white font-semibold py-3 px-6 rounded-md shadow-md hover:bg-blue-600 transition-all self-start md:self-center"
      >
        Add Note
      </motion.button>
    </motion.form>
  );
};

export default NoteForm;
