import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNote, removeNote } from "../../redux/action";
 


const Notes = ()=>{
    console.log(" I am 1stly call from the UI ");
    const [input, setInput]=useState("");
    const notes = useSelector((state:any)=>state.notes)
    const dispatch = useDispatch();

    const handleAdd=()=>{

        console.log("I am inside th ehandle add");
        if(!input.trim()) return;   
        console.log("Input ===> ",input)
        dispatch(addNote(input));
        setInput("");
    }

    return(
        <>
        <div>Notes App</div>
        <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Enter Notes" />
        <button onClick={handleAdd}>Add</button>
        <ul>
            {
                notes.map((note:any)=>{
                    return(
                        <li key={note.id}>
                            {note.text}
                            <button onClick={() => dispatch(removeNote(note.id))}>❌</button>

                        </li>
                    )
                })
            }
        </ul>
        </>
    )
}
export default Notes;