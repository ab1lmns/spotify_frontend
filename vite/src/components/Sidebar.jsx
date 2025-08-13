import React from 'react'
import {assets} from '../assets/assets'
import Button from './Button'

import { useNavigate } from 'react-router-dom'
const Sidebar = () => {
  
  const navigate = useNavigate()
    return (
    <>
    <div className='w-[30%] p-5 h-full flex flex-col gap-5'>
        <div className=" bg-[#121211] w-75 h-50 p-8 flex flex-col gap-10 rounded">
            <div className="flex gap-5 rounded">
                <img className='w-8 h-8' src={assets.home_icon} alt="" />
                <p className='font-bold text-xl'>Home</p>
            </div>
            <div className="flex gap-5 rounded">
                <img className='w-8 h-8' src={assets.search_icon} alt="" />
                <p className='font-bold text-xl'>Search</p>
            </div>
        </div>
        <div className="bg-[#121211] p-5 flex w-75 flex-col gap-5 h-screen rounded">
            <div className="flex justify-between">
                <span className='flex items-center font-bold text-xl gap-3'>
                    <img className='w-8 h-8' src={assets.stack_icon} alt="" />
                    <p className=''>Your library</p>
                </span>
                <span className='flex gap-3'>
                    <img className='w-6 h-6' src={assets.arrow_icon} alt="" />
                    <img className='w-6 h-6' src={assets.plus_icon} alt="" />
                </span>
            </div>
            <div className="flex flex-col gap-4">
                <div className="bg-[#242424] p-4 rounded">
                    <h3 className='text-xl font-bold mb-2'>Create your first playlist</h3>
                    <p className='mb-7'>it`s easy we will help you</p>
                    <Button children="Create Playlist"/>
                </div>
                <div className="bg-[#242424] p-4 rounded">
                    <h3 className='text-xl font-bold mb-2'>Let`s findsome podcasts to follow</h3>
                    <p className='mb-7'>we`ll keep you update on new episodes</p>
                    <Button children="Browse podcasts"/>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Sidebar