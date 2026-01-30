import React, { useState } from "react";
import { motion } from "motion/react"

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
    
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 items-start gap-6">
      <div className=" flex flex-col gap-4">
        <input
          type="text"
          className="border-2 border-white rounded-md px-3 py-2 focus:outline-none focus:border-gray-900"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          placeholder="Enter Task Title"
          name=""
          id=""
        />
        <textarea
          name=""
          className="border-2 border-white rounded-md px-3 py-6 resize-none focus:outline-none focus:border-gray-900"
          onChange={(e) => setContent(e.target.value)}
          value={content}
          placeholder="Write your note details"
          id=""
        ></textarea>
      </div>

      <motion.button
      whileHover={{scale:1.02}}
      whileTap={{scale:0.95}}

      className="py-2 rounded-md cursor-pointer bg-slate-400" type="submit">
        Add Note
      </motion.button>
    </form>
  );
};

export default NoteForm;
