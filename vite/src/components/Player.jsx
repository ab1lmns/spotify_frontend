import React, { useState } from 'react'
import { songsData } from '../assets/assets'
import { assets } from '../assets/assets'
import { useContext } from 'react'
import { PlayerContext } from '../context/PlayContext'
const Player = () => {

    const {seekBar,seekBg,playStatus,play,pause,track,next,nazad,time} = useContext(PlayerContext)
    
    return (
    <>
        <div className= "h-[10%] px-7 pt-2 flex justify-between items-center mt-6">
            <div className="flex gap-3">
                <img className='w-13 h-13' src={track.image} alt="" />
                <div className="">
                    <p className='text-[19px] font-semibold'>{track.name}</p>
                    <p className='text-[19px] '>{track.desc}</p>
                </div>
            </div>
            {/* */}
            <div className="flex flex-col items-center gap-4">
                <div className="flex gap-3">
                    <img className='w-5 h-5 cursor-pointer' src={assets.shuffle_icon}/>
                    <img onClick={nazad} className='w-5 h-5 cursor-pointer' src={assets.prev_icon}/>
                    {playStatus ? <img onClick={pause} className='w-5 h-5 cursor-pointer' src={assets.pause_icon}/> 
                    :
                    <img onClick={play} className='w-5 h-5 cursor-pointer' src={assets.play_icon}/>
                }
                    
                    
                    <img onClick={next} className='w-5 h-5 cursor-pointer' src={assets.next_icon}/>
                    <img className='w-5 h-5 cursor-pointer' src={assets.loop_icon}/>
                </div>
                <div className="flex items-center gap-5">
                    <p>{time.currentTime.minute}:{time.currentTime.second}</p>
                    <div ref={seekBg} className="w-[60vw] max-w-[350px]  bg-gray-300
                     rounded-full cursor-pointer">
                        <hr ref={seekBar} className='h-1 border-none w-0 bg-green-800 rounded-full'/>
                     </div>
                     <p>{time.totalTime.minute}:{time.totalTime.second}</p>
                </div>
            </div>
            <div className="flex gap-3 items-center">
                <img className='w-4 h-4 cursor-pointer' src={assets.plays_icon} />
                <img className='w-4 h-4 cursor-pointer' src={assets.mic_icon} />
                <img className='w-4 h-4 cursor-pointer' src={assets.queue_icon} />
                <img className='w-4 h-4 cursor-pointer' src={assets.speaker_icon} />
                <img className='w-4 h-4 cursor-pointer' src={assets.volume_icon} />
                <div className="w-[80px] h-2 max-w-[140px] bg-gray-300  rounded-full cursor-pointer">
                    <hr className='h-2 border-none w-2 bg-green-700 rounded-full' />
                </div>
                <img className='w-4 h-4 cursor-pointer' src={assets.mini_player_icon} />
                <img className='w-4 h-4 cursor-pointer' src={assets.zoom_icon} />
            </div>
        </div>
    </>
  )
}

export default Player