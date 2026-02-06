import React from 'react'
import { FcGoogle } from "react-icons/fc";
import {BrowserRouter , Route , Routes} from 'react-router-dom'
import Login from './components/Login';
const App = () => {
  return (
    <div>
      <BrowserRouter>
          <Routes>
            <Route path='/login' element = {<Login/>}/>
          </Routes>
      </BrowserRouter>
   
    </div>
  )
}

export default App
