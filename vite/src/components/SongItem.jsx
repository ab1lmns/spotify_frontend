import React from 'react'


const SongItem = ({name,img,desc,id}) => {
  return (
    <div 
    className='min-w-[190px] p-2 px-3 rounded cursor-pointer hover:bg-[#222222]'>
        <img className='rounded w-500' src={img} alt="" />
        <h3 className='text-xl font-bold mt-2 mb-1'>{name}</h3>
        <p className='text-[15px] font-semibold'>{desc}</p>
    </div>
  )
}

export default SongItem