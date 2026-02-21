import React, { useContext } from 'react'
import { AuthContextAPI } from '../../context/AuthContext'
import { NavLink } from 'react-router-dom'
import { UserContextAPI } from '../../context/UseContext'
import Spinners from '../../helpers/Spinners'

const UserAccount = () => {
  let {authUser}=useContext(AuthContextAPI)
  let {userProfile,isLoading}=useContext(UserContextAPI)
  return (
  <section className='h-[100%] w-[100%] flex items-center justify-center '>
    <article className='h-[400px] w-[40%] bg-slate-950 rounded-xl p-4'>
<header className='h-[100px] w-[100%] bg-slate-700 rounded-t-xl flex flex-col items-center '>
<img src={authUser?.photoURL} alt="" className='h-25 w-25 rounded-full -mt-16' />
<h2>{authUser?.displayName}</h2>
<p>{authUser?.email}</p>

</header>
{userProfile ? <div className='mt-2'>
  <h2 className='text-xl text-indigo-300'>Personal Info</h2>
  <article className='flex flex-wrap gap-4 mt-2'>
    <div className='w-[48%] py-2 bg-slate-700 rounded-lg px-4'>
      <h3 className='text-indigo-300'>Phone Number</h3>
      <p>{userProfile?.phonenumber}</p>
    </div>
    <div className='w-[48%] py-2 bg-slate-700 rounded-lg px-4'>
      <h3 className='text-indigo-300'>DOB</h3>
      <p>{userProfile?.dateofbirth}</p>
    </div>
    <div className='w-[48%] py-2 bg-slate-700 rounded-lg px-4'>
      <h3 className='text-indigo-300'>Language</h3>
      <p>{userProfile?.language}</p>
    </div>
    <div className='w-[48%] py-2 bg-slate-700 rounded-lg px-4'>
      <h3 className='text-indigo-300'>Gender</h3>
      <p>{userProfile?.gender}</p>
    </div>
    <div className='w-[100%] py-2 bg-slate-700 rounded-lg px-4'>
      <h3 className='text-indigo-300'>Address</h3>
      <p>{userProfile?.address}</p>
    </div>
  </article>
</div>
:<>
<div className='h-[150px] w-[100%] flex items-center justify-center flex-col gap-3'>
  <h2 className='text-lg'>User data not present</h2>
  <NavLink to={"/user-profile/update-profile"} className={"py-2 px-4 bg-blue-600 rounded-lg"}>Add user data</NavLink>
</div>
</>}
    </article>
    {isLoading && <Spinners/>}
  </section>
  )
}

export default UserAccount
