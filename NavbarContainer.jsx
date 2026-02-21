import React from 'react'
import Logo from './Logo'
import Menu from './Menu'

const NavbarContainer = () => {
  return (
      <header className='h-[70px] sticky top-0 w-[100%] bg-slate-700 shadow-xl z-10 '>
        <article className='w-[95%] m-auto h-[100%] flex items-center justify-between'>
          <Logo/>
          <Menu/>
        </article>
      </header>
  )
}

export default NavbarContainer
