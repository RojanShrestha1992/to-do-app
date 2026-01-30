import { useEffect, useState } from "react"
import NoteForm from "./components/NoteForm"
import NotesList from "./components/NotesList"
import Navbar from "./components/Navbar"


function App() {
  const [notes, setNotes] = useState(()=>{
    //check localstorage initial
    const saved = localStorage.getItem("notes")
    //if yes then parse; else emepty array start
    return saved ? JSON.parse(saved) : []
  })
  useEffect(()=>{
    localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes])


  const addNote = (note) => {
    setNotes((prevNotes)=> [note, ...prevNotes])
  }
  const deleteNote = (id) =>{
    setNotes((prevNotes) => prevNotes.filter((note)=> note.id !== id))
  }
  return (
    // bg-linear-120 from-slate-400 to-slate-700 
    <>
      <div className="   max-w-6xl mx-auto min-h-screen ">
        <div className="p-7">
        <Navbar />
        <NoteForm onAdd={addNote}/>
        <NotesList notes={notes} deleteNote={deleteNote}/>
        </div>
      </div>
    </>
  )
}

export default App
