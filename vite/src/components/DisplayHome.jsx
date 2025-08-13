import React from 'react'
import Navbar from './Navbar'
import AlbumItem from './AlbumItem'
import { albumsData } from '../assets/assets'
import { songsData } from '../assets/assets'
import SongItem from './SongItem'


const DisplayHome = () => {
  return (
    <>
    <Navbar/>
    <div className="mb-4">
        <h1 className='my-5 text-4xl font-semibold'>Featured Charts</h1>
        <div className="flex overflow-x-scroll">
            {albumsData.map((album,index)=>(
                <AlbumItem 
                    key={index} 
                    name={album.name}
                    desc={album.desc}
                    id={album.id}
                    img={album.image}
                    />
                ))}
        </div>
    </div>
    {/**/}
    <div className="mb-4">
        <h1 className='my-5 text-4xl font-semibold'>Today's biggest hits</h1>
        <div className="flex overflow-x-scroll">
            {songsData.map((song,index)=>(
                <SongItem 
                    key={index}
                    name={song.name}
                    desc={song.desc}
                    img={song.image}
                    id={song.id}
                    />
            ))}
        </div>
    </div>
    </>
  )
}

export default DisplayHome