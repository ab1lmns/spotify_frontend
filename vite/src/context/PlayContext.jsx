import React, { useEffect, useRef, useState } from 'react'
import { createContext } from 'react'
import { songsData } from '../assets/assets';

export const PlayerContext = createContext();
const PlayerContextProv = (props) =>{
    const audioRef = useRef()
    const seekBg = useRef()
    const seekBar = useRef()
    const [id,setId] = useState(0)
    const [track,setTrack] = useState(songsData[id])
    const [playStatus,setPlayStatus] = useState(false)
    const [time,setTime] = useState({
        currentTime: {
            second:0,
            minute:0,
        },
        totalTime: {
            second:0,
            minute:0,
        }
    })
    const next = () =>{
        setTrack(songsData[id+1])
        setId(prev => prev+1)
        setPlayStatus(false)
    }
    const nazad = () =>{
        setTrack(songsData[id])
        setId(prev => prev-1)
        setPlayStatus(false)
    }
    const play = () =>{
        audioRef.current.play();
        setPlayStatus(true)
    }
    const pause = () =>{
        audioRef.current.pause();
        setPlayStatus(false)
    }
    useEffect(()=>{
        setTimeout(()=>{
            audioRef.current.ontimeupdate = ()=>{
                seekBar.current.style.width = (Math.floor(audioRef.current.currentTime/audioRef.current.duration*100))+'%'
                setTime({
            currentTime: {
                second:Math.floor(audioRef.current.currentTime%60),
                minute:Math.floor(audioRef.current.currentTime / 60)
            },
            totalTime: {
                second: Math.floor(audioRef.current.duration%60),
                minute: Math.floor(audioRef.current.duration / 60)
            }
        })
            }
        },1000)
    },[audioRef,seekBar])
     const context = {
        audioRef,
        seekBg,
        seekBar,
        track,setTrack,
        playStatus,setPlayStatus,
        time,setTime,
        play,pause,
        next,nazad
    }
    return (
        <PlayerContext.Provider value={context}>
            {props.children}
        </PlayerContext.Provider>
    )
}
export default PlayerContextProv