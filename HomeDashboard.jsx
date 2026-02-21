import React, { useContext } from 'react'
import { AlbumContextAPI } from '../../context/AlbumContext'
import Spinners from '../../helpers/Spinners';
import { NavLink } from 'react-router-dom';

const HomeDashboard = () => {
    let {albums,isLoading}=useContext(AlbumContextAPI)
    console.log(albums);
    
  return (
    <div className='p-8 w-[80%]'>
        <h2 className='text-3xl font-semibold'>Albums</h2>
        <section className='mt-4 flex gap-10 overflow-x-auto scrollbar-hide'>
            {albums.map((album)=>{
                  return <NavLink to="/album-details" state={{album}} key={album.albumId} className='p-4 bg-slate-700 rounded-lg shrink-0'>
                    <img src={album.albumposter} alt="" className='w-[200px] h-[230px] rounded-lg' />
                    <h3 className='mt-2 text-xl font-semibold text-center'>{album.albumtitle}</h3>
                  </NavLink>
            })}
        </section>
      {isLoading && <Spinners/>}
    </div>
  )
}

export default HomeDashboard
