import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Play from './play'

function Home() {
const navigate = useNavigate();

  return (
    <>
      <div className='h-screen w-screen bg-[#0f1111]'>
        <div className='flex place-content-center'>
          <button className='h-[2rem] w-[10rem] bg-gray-200 border-gray-400 border-2 rounded-lg' onClick={() => navigate("/play")}>Play</button>
        </div>
      </div>
    </>
  )
}

export default Home
