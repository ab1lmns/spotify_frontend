import React, { useEffect } from 'react'
import { useRef } from 'react'
import {Routes,Route, useLocation} from 'react-router-dom'
import DisplayHome from './DisplayHome'
import DisplayAlbum from './DisplayAlbum'
import { albumsData } from '../assets/assets'

const Display = () => {
  const displauRef = useRef()
  const location = useLocation();
  const isAlbum = location.pathname.includes('album')
  const albumId = isAlbum ? location.pathname.slice(-1) : '';
  const bgColor = albumsData[Number(albumId)].bgColor;

useEffect(()=>{
  if(isAlbum){
    displauRef.current.style.background = `linear-gradient(${bgColor},#121212)`
  }
  else {
    displauRef.current.style.background = `#121212`
  }
})


  return (
    <>
    <div ref={displauRef} className="w-[100%] h-[95%] mt-[21px] px-6 rounded bg-[#121212] overflow-y-scroll">
        <Routes>
            <Route path='/' element={<DisplayHome/>}/>
            <Route path='/album/:id' element={<DisplayAlbum/>}/>
        </Routes>
    </div>
    </>
  )
}

export default Display