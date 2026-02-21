import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdSupervisorAccount } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { AiFillPicture } from "react-icons/ai";
import { MdManageAccounts } from "react-icons/md";

const UserSidebar = () => {
  return (
    <div className='h-[100%] w-[20%] bg-slate-600 px-4 py-8 shrink-0'>
      <ul className='flex  flex-col gap-3'>
        <li><NavLink to="/user-profile" end className={({isActive})=>{
              return `py-2 w-[100%] px-4 rounded-lg font-semibold flex gap-2 items-center hover:bg-blue-800 ${isActive && "bg-blue-600"}` 
        }}><span><MdSupervisorAccount /></span>My Account</NavLink></li>
        <li><NavLink to={"/user-profile/update-picture"} className={({isActive})=>{
              return `py-2 w-[100%] px-4 rounded-lg font-semibold flex gap-2 items-center hover:bg-blue-800 ${isActive && "bg-blue-600"}` 
        }} ><span><AiFillPicture /></span>Update Picture</NavLink></li>
        <li><NavLink to={"/user-profile/update-profile"}  className={({isActive})=>{
              return `py-2 w-[100%] px-4 rounded-lg font-semibold flex gap-2 items-center hover:bg-blue-800 ${isActive && "bg-blue-600"}` 
        }}><span><MdManageAccounts /></span>Update Profile</NavLink></li>
        <li><NavLink to={"/user-profile/update-password"} className={({isActive})=>{
              return `py-2 w-[100%] px-4 rounded-lg font-semibold flex gap-2 items-center hover:bg-blue-800 ${isActive && "bg-blue-600"}` 
        }} ><span><RiLockPasswordFill /></span>Update Password</NavLink></li>
        <li><NavLink to={"/user-profile/sign-out"} className={({isActive})=>{
              return `py-2 w-[100%] px-4 rounded-lg font-semibold flex gap-2 items-center hover:bg-red-800 ${isActive && "bg-blue-600"}` 
        }} >Sign Out</NavLink></li>
      </ul>
    </div>
  )
}

export default UserSidebar
