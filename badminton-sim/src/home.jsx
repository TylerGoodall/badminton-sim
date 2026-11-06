import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Play from './play'

function Home() {
const navigate = useNavigate();

  return (
    <>
      <div className='h-screen w-full bg-[#0f1111]'>
        <div className='h-full w-full bg-green-600 p-6 opacity-50'>
          <svg className="w-full h-full">
              <rect className='w-full h-full' style={{fill: "transparent", strokeWidth: 4, stroke: "#f0eee9"}}/>
              <line x1={'5%'} x2={'5%'} y1={0} y2={'100%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
              <line x1={'95%'} x2={'95%'} y1={0} y2={'100%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
              <line x1={0} x2={'100%'} y1={'5%'} y2={'5%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
              <line x1={0} x2={'100%'} y1={'95%'} y2={'95%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
              <line x1={0} x2={'100%'} y1={'35%'} y2={'35%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
              <line x1={0} x2={'100%'} y1={'65%'} y2={'65%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
              <line x1={0} x2={'100%'} y1={'50%'} y2={'50%'} style={{strokeWidth: 2, stroke: "#f0eee9", strokeDasharray: 5}}/>
              <line x1={'50%'} x2={'50%'} y1={0} y2={'35%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
              <line x1={'50%'} x2={'50%'} y1={'100%'} y2={'65%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
          </svg>
        </div>
        <div className='flex flex-col justify-center items-center gap-1 -translate-y-115'>
          <h2 className='text-9xl text-[#f0eee9] font-bold mb-4'>5-0</h2>
          <p className='text-2xl text-[#f0eee9] font-bold mb-2'>Build your team and simulate the tournament.</p>
          <button className='h-[3.5rem] w-[16rem] bg-sky-600 rounded-xl text-[#f0eee9] text-3xl font-bold hover:bg-sky-700 hover:cursor-pointer' onClick={() => navigate("/play")}>Play 5-0</button>
          <button className='h-[2.5rem] w-[16rem] bg-[#0f1111] border-[#595959] border-1 rounded-xl text-[#f0eee9] text-xl font-bold hover:bg-[#303636] hover:cursor-pointer'>How to play</button>
          <p className='text-2xl text-[#f0eee9] font-bold mt-2'>8 Players. 5 Events. 1 Tournament.</p>
        </div>
      </div>
    </>
  )
}

export default Home
