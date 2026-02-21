import React, { useState } from 'react'
import toast from 'react-hot-toast'
import Spinners from '../../helpers/Spinners'
import { __DB } from '../../backend/FirebaseConfig'
import { doc, setDoc } from 'firebase/firestore'

const AddAlbum = () => {
  let[isLoading,setisLoading]=useState(false)
  let[album,setAlbum]=useState({
    albumtitle:"",
    albumposter:null,
    albumreleasedate:"",
    albumlanguages:"",
    albumdescription:""

  })

  let handleAlbumChange=(e)=>{
   let value=e.target.value
   let key=e.target.name
   setAlbum({...album,[key]:value})
  }

  let handleAlbumPosterChange=(e)=>{
   let file=e.target.files[0]
   setAlbum({...album,albumposter:file})
  }

  let initialSongData={
    songname:"",
    songfile:null,
    songthumbnail:null,
    songsingers:"",
    songmood:"",
    songdirector:""
  }
  let {albumtitle,albumposter,albumreleasedate,albumlanguages,albumdescription}=album

  let [songs,setSongs]=useState([initialSongData])
  
  let addSong=()=>{
    setSongs([...songs,{...initialSongData}])
  }

  let removeSong=(ind)=>{
    let newSongs=songs.filter((value,index)=>index!==ind)
    setSongs(newSongs)
  
  }

  let handleSongChange=(e,index)=>{
    let value=e.target.value
    let key=e.target.name
    let copy=[...songs]
    copy[index][key]=value
    setSongs(copy)

  }

  let handleFileChange=(e,index)=>{
    let file=e.target.files[0]
    let key=e.target.name
    let copy=[...songs]
    copy[index][key]=file
    setSongs(copy)

  }

  let handleSubmit=async(e)=>{
    e.preventDefault()
    setisLoading(true)
    try{
      let albumPosterData=new FormData()
      albumPosterData.append("file",albumposter)
      albumPosterData.append("upload_preset","Innovators Hub Music")
      

      let posterResponse=await fetch(" https://api.cloudinary.com/v1_1/dtzwbvikm/image/upload",{
        method:"POST",
        body:albumPosterData
      })

      let posterResult=await posterResponse.json()
      let albumId=posterResult.asset_id;
      let albumPosterURL=posterResult.url
      

      let albumData={
        albumId:albumId,
        albumtitle:albumtitle,
        albumposter:albumPosterURL,
        albumreleasedate:albumreleasedate,
        albumlanguages:albumlanguages,
        albumdescription:albumdescription

      }
      console.log(albumData);

      let songData=[]
      await Promise.all(songs.map(async(value,index)=>{
        console.log(value);
        
        let songThumbnailData=new FormData()
        songThumbnailData.append("file",value.songthumbnail)
        songThumbnailData.append("upload_preset","Innovators Hub Music")
        let songThumnailResponse=await fetch(" https://api.cloudinary.com/v1_1/dtzwbvikm/image/upload",{
             method:"POST",
             body:songThumbnailData
         })
         let songThumbnailResult=await songThumnailResponse.json()
         let songThumbnailURL=songThumbnailResult.url

         let songFileData=new FormData()
        songFileData.append("file",value.songfile)
        songFileData.append("upload_preset","Innovators Hub Music")
        let songFileResponse=await fetch(" https://api.cloudinary.com/v1_1/dtzwbvikm/upload",{
          method:"POST",
          body:songFileData
         })
         let songFileResult=await songFileResponse.json()
         let songFileURL=songFileResult.url
         let songFileFormat=songFileResult.format
         let songFileBytes=songFileResult.bytes
         let songFileDuration=songFileResult.duration
         let songFileId=songFileResult.asset_id

        //  console.log(songThumbnailURL);
        //  console.log(songFileURL);
        //  console.log(songFileFormat);
        //  console.log(songFileBytes);
        //  console.log(songFileId);
        //  console.log(songFileDuration);
         
        let songPayLoad={
          songId:songFileId,
          songname:value.songname,
          songURL:songFileURL,
          songThumbnailURL:songThumbnailURL,
          songFormat:songFileFormat,
          songBytes:songFileBytes,
          songDuration:songFileDuration,
          songsingers:value.songsingers,
          songmood:value.songmood,
          songdirector:value.songdirector
        }
        songData.push(songPayLoad)
        
      })
      )
      
     
      let payload={...albumData,songs:songData}
      console.log(payload);
      

      let album_collection=doc(__DB,"album_collection",albumData.albumId)
      await setDoc(album_collection,payload)
      
    }catch(error){
      console.log(error);
      toast.error(error.message)
    }finally{
      setisLoading(false)
    }
    
  }

  
  return (
  <section className='h-[100%] w-[100%] flex  justify-center p-6'>
    <article className='min-h-[800px] w-[75%] bg-slate-950 rounded-xl p-4'>
      <h2 className='text-center text-2xl'>Add Album</h2>
      <form action="" onSubmit={handleSubmit}>
        <h3 className='text-xl mt-3'>Album Details</h3>
        <article className='mt-3 flex flex-wrap gap-3'>
        
    <div className='flex flex-col gap-2 w-[48%]'>
      <label htmlFor="albumtitle" className='block text-[18px]'>Album title</label>
      <input type="text" id='albumtitle'  placeholder='Enter album title' className='outline-null bg-white py-2 px-4 rounded-lg text-black' name='albumtitle' value={albumtitle} onChange={handleAlbumChange}/>
    </div>
    <div className='flex flex-col gap-2 w-[48%]'>
      <label htmlFor="album title" className='block text-[18px]'>Album poster</label>
      <input type="file" id='albumposter'  className='outline-null bg-white py-2 px-4 rounded-lg text-black file:bg-slate-700 file:px-3 file:text-white file:rounded-sm' name='albumposter' onChange={handleAlbumPosterChange} />
    </div>
    <div className='flex flex-col gap-2 w-[48%]'>
      <label htmlFor="releasedate" className='block text-[18px]'>Release date</label>
      <input type="date" id='albumreleasedate' placeholder='Enter album title' className='outline-null bg-white py-2 px-4 rounded-lg text-black' name='albumreleasedate' value={albumreleasedate} onChange={handleAlbumChange}/>
    </div>
    <div className='flex flex-col gap-2 w-[48%]'>
      <label htmlFor="languages" className='block text-[18px]'>Languages</label>
      <input type="text" id='albumlanguages' placeholder='Enter languages' className='outline-null bg-white py-2 px-4 rounded-lg text-black' name='albumlanguages' value={albumlanguages} onChange={handleAlbumChange} />
    </div>
    <div className='flex flex-col gap-2 w-[98%]'>
      <label htmlFor="description" className='block text-[18px]'>Album Description</label>
      <textarea  id='albumdescription' placeholder='Enter album description' className='outline-null bg-white py-2 px-4 rounded-lg text-black' name='albumdescription' value={albumdescription} onChange={handleAlbumChange} />
    </div>
    
        </article>
        <h3 className='mt-3 text-xl'>Song details</h3>
        <article className='mt-3 flex flex-col gap-4'>
          {songs.map((value,index)=>{
               return (
                <section className='bg-slate-700 rounded-lg p-4'>
                  <h4 className='text-center text-lg'>Song {index+1}</h4>
                  <main className='flex flex-wrap gap-3'>
                  <div className='flex flex-col gap-2 w-[32%]'>
                  <label htmlFor="songname" className='block text-[18px]'>Song Name</label>
                  <input type="text" id='songname'  placeholder='Enter song name' className='outline-null bg-white py-2 px-4 rounded-lg text-black' value={value.songname} name='songname' onChange={(e)=>handleSongChange(e,index)}/>
                  </div>
                  <div className='flex flex-col gap-2 w-[32%]'>
                  <label htmlFor="songfile" className='block text-[18px]'>Song File</label>
                  <input type="file" id='songfile'  className='outline-null bg-white py-2 px-4 rounded-lg text-black  file:bg-slate-700 file:px-3 file:text-white file:rounded-sm'  name='songfile' onChange={(e)=>handleFileChange(e,index)} />
                  </div>
                  <div className='flex flex-col gap-2 w-[32%]'>
                  <label htmlFor="thumbnail" className='block text-[18px]'>Song Thumbnail</label>
                  <input type="file" id='thumbnail'   className='outline-null bg-white py-2 px-4 rounded-lg text-black file:bg-slate-700 file:px-3 file:text-white file:rounded-sm' name='songthumbnail' onChange={(e)=>handleFileChange(e,index)}/>
                  </div>
                  <div className='flex flex-col gap-2 w-[32%]'>
                  <label htmlFor="songsingers" className='block text-[18px]'>Singers</label>
                  <input type="text" id='songsingers'  placeholder='Enter singers' className='outline-null bg-white py-2 px-4 rounded-lg text-black' value={value.songsingers} name='songsingers' onChange={(e)=>handleSongChange(e,index)}/>
                  </div>
                  <div className='flex flex-col gap-2 w-[32%]'>
                  <label htmlFor="songmood" className='block text-[18px]'>Mood</label>
                  <input type="text" id='songmood'  placeholder='Enter mood' className='outline-null bg-white py-2 px-4 rounded-lg text-black' value={value.songmood} name='songmood' onChange={(e)=>handleSongChange(e,index)}/>
                 </div>
                 <div className='flex flex-col gap-2 w-[32%]'>
                 <label htmlFor="songdirector" className='block text-[18px]'>Director</label>
                 <input type="text" id='songdirector'  placeholder='Enter director' className='outline-null bg-white py-2 px-4 rounded-lg text-black' value={value.songdirector} name='songdirector' onChange={(e)=>handleSongChange(e,index)} />
                 </div>
                 <div className='flex justify-between w-[100%]'>
                  
                  <div>
                  {songs.length>1 && <input type="button" value="Remove Song" className='py-2 px-4 bg-red-600 rounded-lg cursor-pointer' onClick={()=>removeSong(index)}/>}
                  </div>
                  <div>
                    {songs.length-1===index && <input type="button" value="Add Song" className='py-2 px-4 bg-green-600 rounded-lg cursor-pointer' onClick={addSong}/>}
                  </div>
                 </div>
                  </main>
                </section>               )
          })}
        </article>
        <button className='w-[98%] px-4 py-2 bg-blue-600 hover:bg-blue-800 mt-4 rounded-lg cursor-pointer'>Upload Album</button>
      </form>
    </article>
    {isLoading && <Spinners/>}
  </section>
  )
}

export default AddAlbum
