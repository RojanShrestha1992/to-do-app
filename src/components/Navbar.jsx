import React from 'react'

const Navbar = () => {
  return (
    <div className=' flex justify-between py-2 px-6 bg-white shadow-md '>
        <h1 className="text-3xl font-semibold hover:text-blue-500 cursor-pointer transition duration-300">Notes app</h1>
        <input type="search" className='border-gray-700 border  rounded-md focus:outline-none px-7 py-2 focus:ring-2 focus:ring-blue-400 amx-w-xs sms:w-full' placeholder='Search tasks'/>
    </div>
  )
}

export default Navbar