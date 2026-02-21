import React, { useContext, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AuthContextAPI } from '../../context/AuthContext'
import { signOut } from 'firebase/auth'
import toast from 'react-hot-toast'
import { __AUTH } from '../../backend/FirebaseConfig'
import { UserContextAPI } from '../../context/UseContext'
import Spinners from '../../helpers/Spinners'

const Menu = () => {
      let {authUser}=useContext(AuthContextAPI)
      let{userProfile,isLoading}=useContext(UserContextAPI)
      let navigate=useNavigate()
      let logout=async()=>{
            try{
                  await signOut(__AUTH)
                  toast.success("Logged out")
                  navigate("/auth/login")

            }catch(error){
                  toast.error(error.message)
            }
           
      }
  return (
   <aside>

      <ul className='flex gap-5 font-semibold items-center'>
        {userProfile?.role==="admin"&& authUser &&<li ><NavLink to={"/admin"} className={({isActive})=>{
              return `py-2 px-4  rounded-lg cursor-pointer hover:bg-blue-800 ${isActive && "bg-blue-600"}` 
        }}>Admin</NavLink></li>}
         
        <li ><NavLink to={"/"} className={({isActive})=>{
              return `py-2 px-4  rounded-lg cursor-pointer hover:bg-blue-800 ${isActive && "bg-blue-600"}` 
        }}>Home</NavLink></li>
            
        {authUser?<> <li ><button className={"py-2 px-4  rounded-lg cursor-pointer hover:bg-blue-800 "
        }onClick={logout} >Logout</button></li>
          <li>
            <NavLink to="/user-profile">
                  <img src={authUser.photoURL} alt="" className='h-[30px]  w-[30px] rounded-full' />
            </NavLink>
            </li></>:<> 


         <li ><NavLink to={"auth/login"} className={({isActive})=>{
              return `py-2 px-4  rounded-lg cursor-pointer hover:bg-blue-800 ${isActive && "bg-blue-600"}` 
        }} >Login</NavLink></li>
        <li ><NavLink to={"auth/register"} className={({isActive})=>{
              return `py-2 px-4  rounded-lg cursor-pointer hover:bg-blue-800 ${isActive && "bg-blue-600"}` 
        }}>Register</NavLink></li></>}
    </ul>
    {isLoading && <Spinners/>}
   </aside>
  )
}

export default Menu
