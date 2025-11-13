import React, { useState } from 'react'
import '../Notes/Note_text.css'

function Note_text() {
    const [title,setTitle] = useState('')
    const [details,setDetails] = useState('')
    const [task,setTask] = useState([])

    function handleSubmit(e){
        e.preventDefault();

        if (title.trim().length === 0 && details.trim().length === 0) {
            console.log('Empty note, not added')
            return
        }

        const newTask = { title, details }
        const updatedTasks = [...task, newTask]

        setTask(updatedTasks)
        

        setTitle('')
        setDetails('')
    }

  return (
    <div className='main'>
        <form className="form" onSubmit={handleSubmit}>
            <div className="text">
                <h2>Add Note</h2>
                <input type="text" name="title" placeholder='Title' value={title} onChange={(e)=>setTitle(e.target.value) }/>
                <textarea name="details" cols={50} rows={10} placeholder='Write Details...' value={details}  onChange={(e)=>setDetails(e.target.value)}></textarea>
                <button className='btn'>Submit</button>
            </div>
        </form>
        <div className="storegbox1">
            <h3>Recent Notes</h3>
            <div className="boxes1">
                {
                    task.map((e,idx)=>{
                        return(

                            <div className="box1" key={idx}>
                            <h4 className='boxTitle1'>{e.title}</h4>
                            <p className='boxDetails1'>{e.details}</p>
                        </div>
                        )
                    })
                }
            </div>
        </div>
    </div>
  )
}

export default Note_text
