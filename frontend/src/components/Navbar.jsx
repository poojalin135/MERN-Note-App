import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className ='w-6xl mx-auto tracking-tighter py-2 flex items-center justify-between'>
        <h1 className='font-semibold text-xl'>code ki pathshala</h1>
        <div className='flex gap-6'>
            <Link to={'/'}>Home</Link>
            <Link to={'/create'}>add a Notes</Link>

        </div>
    </div>
  )
}

export default Navbar