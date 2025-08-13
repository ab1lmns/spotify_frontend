import { useContext, useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Player from './components/Player'
import Display from './components/Display'
import { PlayerContext } from './context/PlayContext'
function App() {
  
  const {audioRef,track} = useContext(PlayerContext)
  
  return (
    <>
     <div className="h-screen w-full bg-black text-white">
      <div className="h-[90%] flex">
        <div className="hidden md:block">
          <Sidebar/>
        </div>
        
        <Display/>
      </div>
      <div className="w-full h-[5%] z-999">
        <Player/>
        <audio ref={audioRef} src={track.file} preload='auto'></audio>
      </div>
      
     </div>
    </>
  )
}

export default App
