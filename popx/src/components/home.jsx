
import React from 'react'
import { Link } from 'react-router-dom'

function Home(){
  return (
    <div className='w-full min-h-screen flex justify-center'>
        <div className='w-full max-w-sm min-h-screen border-gray-300 border flex place-items-end rounded-md'>
            <div className='w-full p-4 mb-4'>
                <h1 className='text-3xl font-medium mb-2'>Welcome to PopX</h1>
                <p className='text-gray-600 font-medium mb-6'>Lorem ipsum dolor sit amet,<br /> consectetur adipisicing elit,</p>
                <Link to={'/signup'}><button className='w-full p-3 bg-violet-700 rounded-md font-semibold text-white mt-2 mb-1 cursor-pointer'>Create Account</button></Link>
                <Link to={'/login'}><button className='w-full p-3 bg-violet-400 rounded-md font-semibold mt-2 mb-1 cursor-pointer'>Already Registered? Login</button></Link>
            </div>
        </div>
    </div>
  )
}
export default Home