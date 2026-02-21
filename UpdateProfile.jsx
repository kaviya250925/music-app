import React, { useContext, useState } from 'react'
import { AuthContextAPI } from '../../context/AuthContext'
import { doc, setDoc } from 'firebase/firestore'
import { __DB } from '../../backend/FirebaseConfig'
import toast from 'react-hot-toast'
import { UserContextAPI } from '../../context/UseContext'

const UpdateProfile = () => {

  let {authUser}=useContext(AuthContextAPI)
  let {userProfile}=useContext(UserContextAPI)
  let [data,setData]=useState({
    phonenumber:userProfile?.phonenumber,
    dateofbirth:userProfile?.dateofbirth,
    language:userProfile?.language,
    gender:userProfile?.gender,
    address:userProfile?.address,
  })

  let {phonenumber,dateofbirth,language,gender,address}=data

  let handleChange=(e)=>{
    let key=e.target.name
    let value=e.target.value
    setData({...data,[key]:value})
  }

  let handleSubmit=async(e)=>{
    e.preventDefault()
    let {displayName,email,photoURL,uid}=authUser
    let payload={
      name:displayName,
      email:email,
      photo:photoURL,
      id:uid,
      phonenumber:phonenumber,
      dateofbirth:dateofbirth,
      language:language,
      gender:gender,
      address:address,
      role:"user"
    }
    try{
      console.log(payload);
      
      let user_collection=doc(__DB,"user_profile",uid)
      await setDoc(user_collection,payload)
     toast.success("Data added")
    }catch(error){
         toast.error(error.message)
    }
    
  }
  return (
    <section  className='h-[100%] w-[100%] flex items-center justify-center '>
     <article className='h-[450px] w-[60%] bg-slate-950 rounded-xl p-4'>
   <h2 className='text-center text-2xl'>Upload Profile data</h2>
   <form action="" className='mt-8 flex flex-col gap-4' onSubmit={handleSubmit}>
    <article className='flex gap-5'>
    <div className='flex flex-col gap-2 w-[48%]'>
      <label htmlFor="phonenumber" className='block text-[18px]'>Phone Number</label>
      <input type="tel"  placeholder='Enter phonenumber' className='outline-null bg-white py-2 px-4 rounded-lg text-black' onChange={handleChange} name="phonenumber" value={phonenumber}/>
    </div>
    <div className='flex flex-col gap-2 w-[48%]'>
      <label htmlFor="dateofbirth" className='block text-[18px]'>Date of birth</label>
      <input type="dob" id='dateofbirth' placeholder='dd-mm-yyyy' className='outline-null bg-white py-2 px-4 rounded-lg text-black' onChange={handleChange} name='dateofbirth' value={dateofbirth} />
    </div>
    </article>
    <article className='flex gap-5'>
    <div className='flex flex-col gap-2 w-[48%]'>
      <label htmlFor="language" className='block text-[18px]'>Languages</label>
      <select  id="language" className='outline-null bg-white py-2 px-4 rounded-lg text-black' onChange={handleChange} name='language' value={language} >
        <option value="">Select your language</option>
        <option value="Tamil">Tamil</option>
        <option value="English">English</option>
        <option value="Hindi">Hindi</option>
        <option value="Malayalam">Malayalam</option>
      </select>
      
    </div>
    <div className='flex flex-col gap-2 w-[48%]'>
      <label htmlFor="gender" className='block text-[18px]'>Gender</label>
      <span className='flex gap-2 mt-2'>
      <input type="radio"  className='outline-null bg-white py-2 px-4 rounded-lg text-black' value={"Male"} name='gender' onChange={handleChange} checked={gender==="Male"}/>Male
      <input type="radio"  className='outline-null bg-white py-2 px-4 rounded-lg text-black' onChange={handleChange} value={"Female"} name='gender' checked={gender==="Female"}/>Female
      <input type="radio"  className='outline-null bg-white py-2 px-4 rounded-lg text-black' onChange={handleChange} value={"others"} name='gender' checked={gender==="others"}/>Others
      </span>
      
    </div>
    </article>
    <article className='flex gap-5'>
    <div className='flex flex-col gap-2 w-[100%]'>
      <label htmlFor="address" className='block text-[18px]'>Address</label>
      <textarea  placeholder="Enter address" className='outline-null bg-white py-2 px-4 rounded-lg text-black' onChange={handleChange} name='address' value={address} />
    </div>
    </article>
    <article className='flex gap-5'>
    <div className='flex flex-col gap-2 w-[100%]'>
      <button className='px-4 py-2 bg-blue-600 hover:bg-blue-800 cursor-pointer rounded-lg font-semibold'>Submit</button>
    </div>
    </article>
   
   </form>
     </article>
     </section>
  )
}

export default UpdateProfile
