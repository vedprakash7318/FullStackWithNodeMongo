import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Signup from './Components/Signup'
import Login from './Components/Login'
import ShowForm from './Components/ShowForm'

const App = () => {
  return (
   <Router>
    <Routes>
      <Route path='/' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/show' element={<ShowForm/>}/>
    </Routes>
   </Router>
  )
}

export default App