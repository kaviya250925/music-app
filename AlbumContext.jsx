import { collection, doc, getDocs } from "firebase/firestore"
import { createContext, useEffect, useState } from "react"
import { __DB } from "../backend/FirebaseConfig"

export let AlbumContextAPI=createContext()
let AlbumProvider=(props)=>{
let[albums,setAlbums]=useState([])
let[isLoading,setisLoading]=useState(false)
const [songs, setSongs] = useState([]);
const [isPlaying, setIsPlaying] = useState(false);
const [currentSongIndex, setCurrentSongIndex] = useState(null);


useEffect(()=>{
  let fetchAlbums=async()=>{
   try{
    setisLoading(true)
  let album_collection=collection(__DB,"album_collection")

  let albumSnapshot=await getDocs(album_collection)
  let albumlist=albumSnapshot.docs.map(doc=>doc.data())
  console.log(albumlist);
  setAlbums(albumlist)
  
   }catch(error){

   }finally{
    setisLoading(false)
   }
  }
  fetchAlbums()
},[])
return <AlbumContextAPI.Provider value={{albums,isLoading,songs,setSongs,isPlaying,setIsPlaying,currentSongIndex,setCurrentSongIndex}}>
{props.children}
</AlbumContextAPI.Provider>
}
export default AlbumProvider