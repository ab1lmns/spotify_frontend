import React from 'react'
import Navbar from './Navbar'
import { useParams } from 'react-router-dom'
import { albumsData, assets } from '../assets/assets'
import { songsData } from '../assets/assets'
const DisplayAlbum = () => {
    const {id} = useParams()
    const albumData = albumsData[id]
    console.log(albumData)
    const step = 1000
    const random = Math.floor(Math.random() * (22000000/ step)) * step
    const day = Math.floor(Math.random() * 100)



    return (
    <>
    <Navbar/>
    <div className="mt-5 flex gap-9 items-center">
        <img className='w-50 h-50 rounded' src={albumData.image}/>
        <div className="">
            <span 
            className='text-xl'>
                Playlist</span>
                <h1 className='
                text-7xl font-bold mb-4'>{albumData.name}</h1>
                <h4 className='mb-3'>{albumData.desc}</h4>
                <p className='flex gap-2'>
                    <img className='inline w-5' 
                    src={assets.spotify_logo}  alt="" />
                    <b>Spotify</b>
                    &bull;
                    <b>{random} likes</b>
                    &bull;
                    <b>50 songs</b>

                </p>

        </div>
    </div>
    <div className="grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]">
        <p><b className='mr-4'>#</b>Title</p>
        <p>Album</p>
        <p className='hidden md:block'>Date Added</p>
        <img className='m-auto w-4' src={assets.clock_icon} alt="" />
    </div>
    <hr/>
    {
        songsData.map((song,index)=>(
            <div 
            key={index}
            className="grid grid-cols-3 sm:grid-cols-4 gap-2 p-2 items-center text-[#a7a7a7]
            hover:bg-[#222222] cursor-pointer
            ">
                <p className='text-white'>
                    <b className='mr-4 text-[#a7a7a7]'>{index+1}</b>
                    <img className='inline w-10 mr-5' src={song.image} alt="" />
                    {song.name}
                </p>
                <p className='text-[15px]'>{albumData.name}</p>
                <p className='text-[15px] hidden md:block'>{day}</p>
                <p className='text-[15px] text-center'>{song.duration}</p>
            </div>
        ))
    }
    </>
  )
}

export default DisplayAlbum