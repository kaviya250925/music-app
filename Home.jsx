import React, { useContext } from 'react'
import HomeSidebar from '../components/Home/HomeSidebar';
import { Outlet } from 'react-router-dom';
import { AlbumContextAPI } from '../context/AlbumContext';
import CustomAudioPlayer from 'react-pro-audio-player';

const Home = () => {

   let {songs,setSongs,isPlaying,setIsPlaying,currentSongIndex,setCurrentSongIndex}=useContext(AlbumContextAPI)
  
  return (
    <>
    <div className='min-h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex'>
      <HomeSidebar/>
      <Outlet/>
    </div>
    {currentSongIndex !== null && (
      <div className='fixed bottom-0 w-full'>
         <CustomAudioPlayer
        songs={songs}
        isPlaying={isPlaying}
        currentSongIndex={currentSongIndex}
        onPlayPauseChange={setIsPlaying}
        onSongChange={setCurrentSongIndex}
        songUrlKey="songURL"
        songNameKey="songname"
        songThumbnailKey="songThumbnailURL" 
        songSingerKey="songsingers"
      />
      </div>
     
    )}
    </>
    
  )
}

export default Home
