import { updateProfile } from 'firebase/auth'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { AuthContextAPI } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import Spinners from '../../helpers/Spinners'

const UpdatePicture = () => {
  let[picture,setPicture]=useState(null)
  let[preview,setPreview]=useState(null)
  let {authUser}=useContext(AuthContextAPI)
  let navigate=useNavigate()
  let[isLoading,setisLoading]=useState(false)

  let handleChange=(e)=>{
  //  console.log(e.target.files[0]);
   let file=e.target.files[0];
   
   setPicture(file)
   if(file){
    let url=URL.createObjectURL(file)
    console.log(url);
    setPreview(url)
    
   }
  }

  let handleSubmit=async(e)=>{
    e.preventDefault()
    setisLoading(true)
    try{
       
       if(!picture){
        toast.error("Select a photo")
        return;
       }else{
        const data=new FormData()
        data.append("file",picture)
        data.append("upload_preset","Innovators Hub Music")
         let response=await fetch(" https://api.cloudinary.com/v1_1/dtzwbvikm/image/upload",{
          method:"POST",
          body:data
        })
        let result= await response.json()
        console.log(result);

        await updateProfile(authUser,{
          photoURL:result.url
        })
        toast.success("Photo updated")
        navigate("/user-profile")
        

       }
    }catch(error){
      toast.error(error.message)
    }finally{
      setisLoading(false)
    }
  }
  return (
   <section  className='h-[100%] w-[100%] flex items-center justify-center '>
     <article className='h-[300px] w-[40%] bg-slate-950 rounded-xl p-4'>
      <h2 className='text-center text-2xl'>Upload Profile Picture</h2>
      <form action="" className='flex flex-col gap-3 mt-4 items-center justify-center' onSubmit={handleSubmit}>
        <div className='h-32 w-32 mt-auto bg-gray-700 rounded-full'>
          {preview? <img src={preview} className='h-[100%] w-[100%] rounded-full'/>:<div className='h-[100%] w-[100%] flex items-center justify-center'>No file selected</div>}
        </div>
        <label htmlFor="picture" className='block py-2 w-[100%]  text-center rounded-lg border-dotted border-2' accept="image/*">Select a photo</label>
        <input type="file" id='picture' className='hidden' onChange={handleChange} name='picture' />
        <button className='py-2 px-4 w-[100%]  bg-blue-600 rounded-lg cursor-pointer hover:bg-blue-800'>Upload Photo</button>
      </form>
     </article>
     {isLoading && <Spinners/>}
   </section>
  )
}

export default UpdatePicture
