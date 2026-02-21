import React from 'react'
import UserSidebar from './UserSidebar'
import { Outlet } from 'react-router-dom'

const UserLayout = () => {
  return (
    <div className='h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex'>
      <UserSidebar/>
      <Outlet/>
    </div>
  )
}

export default UserLayout
