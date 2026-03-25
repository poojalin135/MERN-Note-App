import React from 'react'
import{BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Create from './pages/Create'
import Note from './pages/Note'
import Edit from './pages/Edit'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={ <Home/>} />
        <Route path='/create' element={ <Create/>} />
        <Route path='/note/:id' element={ <Note/>} />
        <Route path='/edit' element={ <Edit/>} />



      </Routes>
    </BrowserRouter>
 
  )
}

export default App
