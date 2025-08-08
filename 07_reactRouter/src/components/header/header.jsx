import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <>

    <header className='bg-pink-600 text-white'>
      <div className='w-full h-full flex justify-center items-center'>
        <NavLink to="/" className={({isActive})=>`${isActive ? "text-pink-300":"text-white"} m-3`}>Home</NavLink>
        <NavLink to="Contact" className={({isActive})=>` ${isActive ? "text-pink-300":"text-white"} hover:text-pink-300 `}>Contact</NavLink>
      </div>
    </header>
    </>
  )
}

export default Header
