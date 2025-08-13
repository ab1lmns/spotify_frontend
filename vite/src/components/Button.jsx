import React from 'react'

const Button = ({children,color,bgCol,wid}) => {
  return (
    <>
    <button style={{color:color,
      backgroundColor:bgCol,
      width:wid}} 
      
      className='cursor-pointer
       bg-white text-black w-40 font-semibold h-9 rounded-4xl'>
        {children}
    </button>
    </>
  )
}

export default Button