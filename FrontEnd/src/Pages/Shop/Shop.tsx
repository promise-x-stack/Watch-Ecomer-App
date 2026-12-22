import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Products from './Products/Products'
import Cart from './Cart/Cart'

function Shop():React.JSX.Element{
  return (
    <Routes>
      <Route path='/products' element={<Products />} />
      <Route path='/cart' element={<Cart />} />
    </Routes>
  )
}

export default Shop