import React from 'react'
import { NavLink } from 'react-router-dom'
import { RiDashboardFill } from "react-icons/ri";

const AdminSidebar = () => {
  return (
    <div className='h-[calc(100vh-70px)] sticky top-[70px] w-[20%] bg-slate-600 px-4 py-8 shrink-0'>
     <ul className='flex  flex-col gap-3'>
      <li><NavLink to="/admin" end className={({isActive})=>{
            return `py-2 w-[100%] px-4 rounded-lg font-semibold flex gap-2 items-center hover:bg-blue-800 ${isActive && "bg-blue-600"}` 
      }}><span><RiDashboardFill /></span>Dashboard</NavLink></li>
      <li><NavLink to={"/admin/add-album"} className={({isActive})=>{
            return `py-2 w-[100%] px-4 rounded-lg font-semibold flex gap-2 items-center hover:bg-blue-800 ${isActive && "bg-blue-600"}` 
      }} >Add Album</NavLink></li>
    </ul> 
  </div>
  )
}

export default AdminSidebar
