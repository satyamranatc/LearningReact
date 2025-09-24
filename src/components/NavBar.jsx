import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <nav className='bg-black text-white flex justify-between items-center px-4 py-2' >
      <h2 className='text-2xl' >React App</h2>
      <ul className='flex gap-2.5' >
        <li><Link className='hover:text-emerald-500' to={"/"} >Home</Link></li>
        <li><Link className='hover:text-emerald-500' to={"/admin"} >Admin</Link></li>
        <li><Link className='hover:text-emerald-500' to={"/products"} >Products</Link></li>
      </ul>
    </nav>
  )
}
