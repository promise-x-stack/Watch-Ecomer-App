import { Routes, Route } from 'react-router-dom'
import React from 'react'
import Signup from './Signup/Signup'
import Signin from './Signin/Signin'

function Auth():React.JSX.Element{
  return (
    <Routes>
        <Route path='/signup' element={<Signup/>} />
        <Route path='/login' element={<Signin />} />
    </Routes>
  )
}

export default Auth