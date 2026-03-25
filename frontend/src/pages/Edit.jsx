import React from 'react'
import Navbar from '../components/Navbar'
import {useForm } from 'react-hook-form'
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';


function Edit() {

 const location =  useLocation()
 console.log(location.state._id);

// useForm() is use to create form,data lena ,and validaye data
// use form ek object leta hai jahan hum apnaaa purana value dikha sakte hai like by using
// defaultValue{}
 const{ handleSubmit , register}=useForm({
    defaultValues :{
        title : location.state.title,
        content : location.state.content
    }
 })

  const navigate = useNavigate()
  async function handleData(data){
   console.log(data);
   let res = await axios.put(`http://localhost:3000/api/note/${location.state._id}`,data)
   console.log(res);
   navigate('/');
 }

  return (
     <div className='bg-zinc-200 min-h-screen max-w-6xl mx-auto'>
        <Navbar/>
        <form onSubmit={handleSubmit(handleData)} className=' flex flex-col gap-4 w-lg mx-auto my-12'>
        <h1 className='tracking-tighter font-semibold text-xl'>
         Edit a Note</h1>
         {/* title */}
          <div className=' flex flex-col gap-2'>
             <label htmlFor='title'>Title</label>
             <input
             {...register("title")}
             className='border border-zinc-700 px-4 py-2 rounded-xl text-sm' 
             type="text" placeholder='Enter Title' id='title'
             />
          </div>
          {/* content */}
          <div className=' flex flex-col gap-2'>
             <label htmlFor='content'>Content</label>
             <textarea 
              {...register("content")}
             className='border border-zinc-700 px-4 py-2 rounded-xl text-sm' 
             placeholder='Enter your content' id='content'
             />
          </div>
          <button className='bg-blue-500 px-4 py-2 text-whiite rounded-lg my-2 text-xs font-semibold w-fit'>submit</button>
        </form>
    </div>
  )
}

export default Edit                                                      