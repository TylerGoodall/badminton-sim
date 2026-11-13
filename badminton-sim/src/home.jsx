import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Play from './play'

function Home() {
const navigate = useNavigate();

const scrollToHowToPlay = () => {
  window.scrollTo({
    top: document.documentElement.scrollHeight,
    behavior: 'auto'
  })
}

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
        <div className='flex flex-col justify-center items-center gap-1 -translate-y-99 sm:-translate-y-115'>
          <h2 className='text-7xl sm:text-9xl text-[#f0eee9] font-bold mb-4'>5-0</h2>
          <p className='text-lg sm:text-2xl text-[#f0eee9] font-bold mb-2'>Build your team and simulate the tournament.</p>
          <button className='h-[3.5rem] w-[16rem] bg-sky-600 rounded-xl text-[#f0eee9] text-xl sm:text-3xl font-bold hover:bg-sky-700 hover:cursor-pointer' onClick={() => navigate("/play")}>Play 5-0</button>
          <button className='h-[2.5rem] w-[16rem] bg-[#0f1111] border-[#595959] border-1 rounded-xl text-[#f0eee9] text-md sm:text-xl font-bold hover:bg-[#303636] hover:cursor-pointer' onClick={scrollToHowToPlay}>How to play</button>
          <p className='text-lg sm:text-2xl text-[#f0eee9] font-bold mt-2'>8 Players. 5 Events. 1 Tournament.</p>
        </div>
        <div className='bg-[#0f1111] flex flex-col gap-6 justify-items-center -translate-y-68 sm:-translate-y-84 p-10'>
          <h2 className='text-[#f0eee9] font-bold sm:text-3xl'>How to play</h2>
          <div className='flex gap-6'>
            <div className='w-[3rem] h-[3rem] bg-sky-900 rounded-xl text-[#f0eee9] text-center text-lg place-content-center font-bold'>1</div>
            <div className='text-[#f0eee9] font-bold text-center place-content-center'>Spin an event</div>
          </div>
          <div className='flex gap-6'>
            <div className='w-[3rem] h-[3rem] bg-sky-900 rounded-xl text-[#f0eee9] text-center text-lg place-content-center font-bold'>2</div>
            <div className='text-[#f0eee9] font-bold text-center place-content-center'>Select a player</div>
          </div>
          <div className='flex gap-6'>
            <div className='w-[3rem] h-[3rem] bg-sky-900 rounded-xl text-[#f0eee9] text-center text-lg place-content-center font-bold'>3</div>
            <div className='text-[#f0eee9] font-bold text-center place-content-center'>Draft your team</div>
          </div>
          <div className='flex gap-6'>
            <div className='w-[3rem] h-[3rem] bg-sky-900 rounded-xl text-[#f0eee9] text-center text-lg place-content-center font-bold'>4</div>
            <div className='text-[#f0eee9] font-bold text-center place-content-center'>Simulate the tournament</div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
