import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';

function Note() {
    let params = useParams();  //to det thr id of the note and use below
     let [note,setNote] = useState(null);
     let navigate = useNavigate();  // jau page ku jiba pai chahinbu se neiki jiba
//    api calll 
  async function getNote() {    //to get the note id and create dynamic route for all id
    let res = await axios.get(`http://localhost:3000/api/note/${params.id}`)
    console.log(res)
    setNote(res.data.note)
  }
//  func call by using useEffect
   useEffect(function (){
     getNote();
   },[])

  //  delete note
  async function deleteNote() {    //to get the note id and create dynamic route for all id
    let res = await axios.delete(`http://localhost:3000/api/note/${params.id}`)
    console.log(res);
    navigate('/');
  }


//    render the page
  return note && (
    <div className='w-6xl mx-auto tracking-tighter'>
        <Navbar/>
        <Link to={'/'} className=' bg-blue-500 px-4 py-2 rounded-lg my-6 block w-fit text-white'>Back</Link>
        <h1>Notes Details - { params.id}</h1>
        <h1 className='text-4xl font-semibold tracking-tighter my-4'>{note.title}</h1>
        <p className='text-3xl'>{note.content} </p>
        
        
        <div className='flex items-center gap-4 my-5'>
          
        <button 
        onClick={()=>navigate('/edit',{state : note})}
         className='bg-orange-400 px-4 py-2 rounded-lg my-6 block w-fit text-white'> 
         Edit
         </button>

        <button
         onClick={deleteNote}  
         className='bg-red-500 px-4 py-2 text-white rounded-lg'>
          Delete
          </button>
        </div>
    </div>
  )
}

export default Note