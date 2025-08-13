import React from 'react'
import { assets } from '../assets/assets'
import Button from './Button'
import { useNavigate } from 'react-router-dom'
const Navbar = () => {
  
  const navigate = useNavigate()
    return (
    <>
    <div className="w-full flex justify-between items-center pt-4">
        <div className="flex items-center gap-2">
            <img onClick={()=>navigate(-1)} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' 
            src={assets.arrow_left} alt="" />
            <img onClick={()=>navigate(1)} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' 
            src={assets.arrow_right} alt="" />
        </div>
        <div className="flex items-center gap-4">
            <Button children='Explore Premium'/>
            <Button 
                wid="120px"
                color="white" 
                bgCol="black"  
                children='Install App'/>
            <p className='h-9 w-9 rounded-full bg-green-600 text-center text-2xl'>A</p>
        </div>
    </div>
    <div className="flex items-center gap-2 mt-4">
        <p className='bg-white text-black px-4 py-2 text-[15px] rounded-4xl'>All</p>
        <p className='bg-black px-4 py-2 rounded-4xl text-[15px]'>Music</p>
        <p className='bg-black px-4 py-2 rounded-4xl text-[15px]'>Podcasts</p>
    </div>
    </>
  )
}

export default Navbar