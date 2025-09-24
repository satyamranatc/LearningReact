import React from 'react'

import NavBar from './components/NavBar.jsx'
import Home from './pages/Home.jsx'
import Admin from './pages/Admin.jsx'
import Products from './pages/Products.jsx'

import {BrowserRouter, Routes, Route} from 'react-router-dom'


export default function App() {
  return (
    <div>
      <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path = "/" element = {<Home/>}/>
          <Route path = "/admin" element = {<Admin/>}/>
          <Route path = "/products" element = {<Products/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}
