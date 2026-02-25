import React from 'react'
import Navbar from './component/Navbar'
import { useLocation } from 'react-router-dom'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home'

function App() {
  const isOwnerPath = useLocation().pathname.includes("Owner")
  return (
    <div>
      {!isOwnerPath && <Navbar/>}
      <div className='min-h-[70vh]'>
       <Routes>
         <Route path='/' element={<Home/>}></Route>
       </Routes>
      </div>
    </div>
  )
}

export default App
