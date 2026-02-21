import React from 'react'
import AdminSidebar from './AdminSidebar'
import { Outlet } from 'react-router-dom'

const AdminLayout = () => {
  return (
    <div className='min-h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex'>
      <AdminSidebar/>
      <Outlet/>
    </div>
  )
}

export default AdminLayout
