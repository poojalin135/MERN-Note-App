import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Cards from '../components/Cards'
import axios from 'axios'

function Home() {
//  jo v data frontend me show karna hai use variable me store nahin karna hai
// so use useState(data,function jo data ko modify kare)
 const [notes,setNotes] =useState(null); 

  //  this code for access bata from backend
  async function getAllNotes() {
  let res = await axios.get("http://localhost:3000/api/note")
  console.log(res.data.notes);
  setNotes(res.data.notes); //uper jo useState hai wahan se data araha hai
  }
// job component first time render hoga tab getAllNotes()run karega
 useEffect(function(){
  getAllNotes()
 },[]);   


  return (
  <div className='bg-zinc-200 min-h-screen max-w-6xl mx-auto'>
        <Navbar/>
        <h1 className='my-4 text-3xl text-blue-600 font-bold tracking-tighter'> Notes</h1>

        <div className='grid grid-cols-3 gap-5'>
         {/*  create dynamic card jitna data utna card */}
         {
          notes && notes.map(function(note,idx){
            return <Cards key={idx} data = {note}/>
          })
         }
          
        </div>
    </div>
  )
}

export default Home