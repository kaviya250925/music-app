import { doc, onSnapshot } from "firebase/firestore"
import { createContext, useContext, useEffect, useState } from "react"
import { __DB } from "../backend/FirebaseConfig"
import { AuthContextAPI } from "./AuthContext"

 export let UserContextAPI=createContext()

let UseProvider=(props)=>{
    let{authUser}=useContext(AuthContextAPI)
    let[userProfile,setUserProfile]=useState(null)
    let[isLoading,setisLoading]=useState(true)

    useEffect(()=>{
      let fetchProfile=()=>{
       let user_collection= doc(__DB,"user_profile",authUser?.uid)
        onSnapshot(user_collection,(data)=>{
            //   console.log(data.data());
            setUserProfile(data.data())
              
        })
      }
      if(authUser){
        fetchProfile()
      }
      setisLoading(false)
    },[authUser])
    return <UserContextAPI.Provider value={{userProfile,isLoading}}>
        {props.children}
    </UserContextAPI.Provider>
}
export default UseProvider
