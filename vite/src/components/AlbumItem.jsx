import React from 'react'
import { useNavigate } from 'react-router-dom'
const AlbumItem = ({img,name,desc,id}) => {
  const navigate = useNavigate()
  
  return (
    <div 
    onClick={()=>navigate(`/album/${id}`)}
    className='min-w-[150px] p-2 px-3 rounded cursor-pointer hover:bg-[#222222]'>
        <img className='rounded' src={img} alt="" />
        <h3 className='text-xl font-bold mt-2 mb-1'>{name}</h3>
        <p className='text-[15px] font-semibold'>{desc}</p>
    </div>
  )
}

export default AlbumItem