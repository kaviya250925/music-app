import { reauthenticateWithCredential, sendPasswordResetEmail, updatePassword } from 'firebase/auth';
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast';
import { MdVisibility } from "react-icons/md";
import { MdVisibilityOff } from "react-icons/md";
import { AuthContextAPI } from '../../context/AuthContext';
import { EmailAuthProvider } from 'firebase/auth/web-extension';
import { __AUTH } from '../../backend/FirebaseConfig';

const UpdatePassword = () => {


   let[togglecurrentPassword,settogglecurrentPassword]=useState(false)
   let[togglenewPassword,settogglenewPassword]=useState(false)
   let[toggleconfirmPassword,settoggleconfirmPassword]=useState(false)

   let {authUser}=useContext(AuthContextAPI)
   let[data,setData]=useState({
       currentpassword:"",
       newpassword:"",
       confirmpassword:""
     })

     let{currentpassword,newpassword,confirmpassword}=data

     let handleChange=(e)=>{
       let value=e.target.value
       let key=e.target.name
       setData({...data,[key]:value})
     }

     let handleSubmit=async (e)=>{
       e.preventDefault()

       if(newpassword!==confirmpassword){
         toast.error("Confirm Password does not match")
        setData({...data,confirmpassword:""})
         return;
       }
       try {
         const output = EmailAuthProvider.credential(authUser.email, currentpassword);
         await reauthenticateWithCredential(authUser, output);
  

         await updatePassword(authUser, newpassword);
         toast.success('Password updated successfully');
         setData({ currentPassword: '', newPassword: '', confirmpassword: '' });
       } catch (error) {
         toast.error(error.message);
       }
   }
  return (
     <section  className='h-[100%] w-[100%] flex items-center justify-center '>
      <article className='h-[450px] w-[40%] bg-slate-950 rounded-xl p-4'>
    <h2 className='text-center text-2xl'>Update Password</h2>
    <form action="" className='mt-8 flex flex-col gap-4' onSubmit={handleSubmit}>
      <div className='relative'>
                     <label htmlFor="currentpassword" className='block text-medium'>Current Password</label>
                     <input type={togglecurrentPassword?"text":"password"} id='currentpassword' placeholder="Enter current password" className='outline-null bg-white py-2 px-4  text-black w-[100%] my-1 rounded-[5px] pl-2' onChange={handleChange} name='currentpassword' value={currentpassword} />
                     {togglecurrentPassword?(<MdVisibility  className=' absolute top-10 right-3 cursor-pointer text-black'  onClick={()=>{
                       settogglecurrentPassword(!togglecurrentPassword)
                     }} />):(<MdVisibilityOff  className=' absolute top-10 right-3 cursor-pointer text-black' onClick={()=>{
                       settogglecurrentPassword(!togglecurrentPassword)
                     }} />)}
                   
      </div>

      <div className='relative'>
                     <label htmlFor="newpassword" className='block text-medium'>New Password</label>
                     <input type={togglenewPassword?"text":"password"} id='newpassword' placeholder="Enter new password" className='outline-null bg-white py-2 px-4  text-black w-[100%] my-1 rounded-[5px] pl-2' onChange={handleChange} name='newpassword' value={newpassword} />
                     {togglenewPassword?(<MdVisibility  className=' absolute top-10 right-3 cursor-pointer text-black'  onClick={()=>{
                       settogglenewPassword(!togglenewPassword)
                     }} />):(<MdVisibilityOff  className=' absolute top-10 right-3 cursor-pointer text-black' onClick={()=>{
                       settogglenewPassword(!togglenewPassword)
                     }} />)}
                   
      </div>
   
      <div className='relative'>
                     <label htmlFor="confirmpassword" className='block text-medium'>Confirm Password</label>
                     <input type={toggleconfirmPassword?"text":"password"} id='confirmpassword' placeholder="Confirm password" className='outline-null bg-white py-2 px-4  text-black w-[100%] my-1 rounded-[5px] pl-2' onChange={handleChange} name='confirmpassword' value={confirmpassword} />
                    {toggleconfirmPassword?(<MdVisibility  className=' absolute top-10 right-3 cursor-pointer text-black'  onClick={()=>{
                      settoggleconfirmPassword(!toggleconfirmPassword)
                     }} />):(<MdVisibilityOff  className=' absolute top-10 right-3 cursor-pointer text-black' onClick={()=>{
                       settoggleconfirmPassword(!toggleconfirmPassword)
                     }} />)}
                   
      </div>
     <div>
     <button className='py-1 px-3 bg-blue-600 rounded-[5px] w-[100%] mt-2 cursor-pointer hover:bg-blue-800'>Update</button>
     </div>
     </form>
     </article>
     </section>


  
  )
}

export default UpdatePassword
