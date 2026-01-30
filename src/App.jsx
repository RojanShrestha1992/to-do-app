import {  useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";
import Navbar from "./components/Navbar";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [search, setSearch] = useState("")

  const filteredNotes = notes.filter((note)=>{
    return(
    note.title.toLowerCase().includes(search.toLowerCase()) || note.content.toLowerCase().includes(search.toLowerCase())
    )
  })
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => setNotes((prev) => [note, ...prev]);
  const deleteNote = (id) =>
    setNotes((prev) => prev.filter((n) => n.id !== id));

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-200 via-slate-300 to-slate-400">
      <div className="max-w-5xl mx-auto p-6">
        <Navbar search={search} setSearch={setSearch} />
        <NoteForm onAdd={addNote} />
        <NotesList  notes={filteredNotes} deleteNote={deleteNote} />
      </div>
    </div>
  );
}

export default App;
