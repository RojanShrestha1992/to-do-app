import React from 'react'
import NoteItem from './NoteItem'

const NotesList = ({notes, deleteNote}) => {
    if(!notes || notes.length === 0){
        return <p className='font-semibold mt-5'>No notes found. consider adding notes</p>
    }
    console.log(notes)
  return (
    <div className='mt-5'>
        <h1 className='font-bold'>Your Notes</h1>
        {notes.map((note)=>(
            <NoteItem note={note} key={note.id} deleteNote={deleteNote} />
        ))}
    

    </div>
  )
}

export default NotesList