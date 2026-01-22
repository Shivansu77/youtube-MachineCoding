import React from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import { FaCircleUser } from "react-icons/fa6";
import { useDispatch } from 'react-redux';
import { toggleMenu } from '../utils/appSlice';
const Head = () => {
    const dispatch = useDispatch();
    const handleMenu = () => {
        dispatch(toggleMenu())
    }   

  return (
    <div className='flex justify-between items-center p-4 shadow-md'>
        <div className='flex items-center p-2 shadow-lg gap-4'>
            <RxHamburgerMenu onClick={handleMenu}/>
            <img src="https://www.nicepng.com/png/detail/940-9401665_television-show-icons-youtube-subscribe-computer-video-logo.png" alt="youtube-logo" width={80} height={50} />
        </div>
        <div>
            <input type="text" className='border border-gray-400 w-80 p-2 rounded-l-full' />
            <button className='border border-gray-400 p-2 rounded-r-full bg-gray-200'>Search</button>
        </div>
        <div className=''>
    <FaCircleUser className='text-3xl text-gray-700 hover:text-gray-900 cursor-pointer' />
        </div>

    </div>
  )
}

export default Head