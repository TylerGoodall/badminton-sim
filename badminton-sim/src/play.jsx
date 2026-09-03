import { useState } from "react";

function Play(){
const [event, setEvent] = useState("");
    
    return(
        <>
            <div className="h-screen w-screen bg-[#0f1111]">
                <div className="flex p-[10rem] justify-center">
                    <div className="basis-1/2">
                        <h2 className="text-[#f0eee9] font-bold mb-2">Your Team</h2>
                        <div className="w-[10rem] bg-gray-900 h-[8rem] border-2 border-zinc-500 rounded-lg">
                            <p className="text-[#f0eee9]">Men's Singles</p>
                            <div className="border-1 border-zinc-500"/>
                            <div className="p-4 justify-center">
                                <div className="w-[6rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] items-center">
                                    <p className="text-gray-400 text-center">M</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="basis-1/2">
                        <div className="flex flex-col">
                            <div className="flex flex-col">
                                <div className="flex basis-1/2 mb-2">
                                    <p className="text-gray-100 mr-28">Event</p>
                                    <p className="text-gray-100">Gender</p>
                                </div>
                                <div className="flex basis-1/2 mb-2">
                                    <p className="w-[8rem] border-2 border-gray-400 bg-gray-200 rounded-lg text-[#0f1111] p-0.5 text-center mr-5">Men's Singles</p>
                                    <p className="w-[5rem] border-2 border-gray-400 bg-gray-200 rounded-lg text-[#0f1111] p-0.5 text-center">Man</p>
                                </div>
                            </div>
                            <div className="flex w-[14rem] justify-center">
                                <button className="w-[8rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1">Spin</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Play;