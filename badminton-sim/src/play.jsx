import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Play(){
const [event, setEvent] = useState("");
const [players, setPlayers] = useState([]);
const [clicked, setClicked] =  useState(false);
const [selPlayer, setSelPlayer] = useState();
const [remainingPlayers, setRemainingPlayers] = useState([]);
const [remainingEvents, setRemainingEvents] = useState(["Men's Singles", "Women's Doubles", "Men's Doubles", "Women's Doubles", "Mixed Doubles"]);
const [showEvents, setShowEvents] = useState(false);
const [loading, setLoading] = useState(true);
const navigate = useNavigate();

const generatePlayers = () => {
    const allPlayers = []

    for (let i = 0; i < 100; i++) {
        let stats = generatePlayerStats();
        const player = {
            Name: `Player ${i+1}`,
            Stats: stats,
            Overall: calculateOverall(stats),
        }
        allPlayers.push(player)
        //console.log(player);
    }

    setPlayers(allPlayers)
}

const generatePlayerStats = () => {
    const min = 1;
    const max = 20;
    const stats = {
        Serve: Math.floor(Math.random() * (max - min)) + min,
        "Serve Return": Math.floor(Math.random() * (max - min)) + min,
        Smash: Math.floor(Math.random() * (max - min)) + min,
        Clear: Math.floor(Math.random() * (max - min)) + min,
        "Drop Shot": Math.floor(Math.random() * (max - min)) + min,
        Lift: Math.floor(Math.random() * (max - min)) + min,
        "Net Shots": Math.floor(Math.random() * (max - min)) + min,
        Drive: Math.floor(Math.random() * (max - min)) + min,
        Defence: Math.floor(Math.random() * (max - min)) + min,
        Forehand: Math.floor(Math.random() * (max - min)) + min,
        Backhand: Math.floor(Math.random() * (max - min)) + min,
        Bevel: Math.floor(Math.random() * (max - min)) + min,
        Panhandle: Math.floor(Math.random() * (max - min)) + min,
        "Shot Selection": Math.floor(Math.random() * (max - min)) + min,
        Composure: Math.floor(Math.random() * (max - min)) + min,
        Anticipation: Math.floor(Math.random() * (max - min)) + min,
        Positioning: Math.floor(Math.random() * (max - min)) + min,
        Motivation: Math.floor(Math.random() * (max - min)) + min,
        Footwork: Math.floor(Math.random() * (max - min)) + min,
        Stamina: Math.floor(Math.random() * (max - min)) + min,
        Speed: Math.floor(Math.random() * (max - min)) + min,
        Agility: Math.floor(Math.random() * (max - min)) + min,
        Reflexes: Math.floor(Math.random() * (max - min)) + min,
        "Natural Fitness": Math.floor(Math.random() * (max - min)) + min,
    }

    return stats;
}

const calculateOverall = (stats) => {
    let count = 0;
    for (const stat of Object.keys(stats)) {
        count += stats[stat]
    }

    return Math.floor((count / 24) * 5)
}

const handleSelectPlayer = (player) => {
    /*setSelPlayer(player);
    setClicked(false);
    setRemainingPlayers(players.filter(a => a.Name != player.Name));*/
    setShowEvents(true);
}

function listEvents() {
    return (
        <div className="flex justify-between p-1">
            {remainingEvents.map(event => 
                <div key={event} className="bg-cyan-700 hover:bg-cyan-800 border-1 max-w-[5rem] border-cyan-900 p-1 rounded-md">
                    <p className="text-[#f0eee9] text-xs hover:cursor-pointer mr-1">{event}</p>
                </div>
            )}
        </div>
    )
}

function listPlayers() {
    const randomisePlayers = [...players.sort(() => Math.random() - .5)];
    const randomPlayers = [...randomisePlayers.slice(0, 5)];

    return (
        <div className="grid gap-1">
            {randomPlayers.map(player => 
                <div key={player.Name} className="flex flex-col bg-red-700 hover:bg-red-900 p-1 rounded-md" onClick={() => handleSelectPlayer(player)}>
                    <div className="flex">
                        <p className="text-[#f0eee9] mr-3">{player.Name}</p>
                        <p className="text-[#f0eee9]">{player.Overall}</p>
                    </div>
                    {/*console.log(player)*/}
                    {showEvents && listEvents()}
                </div>
            )}
        </div>
    )
}

useEffect(() => {
    //generatePlayers();
    fetch('/players.json')
    .then(response => response.json())
    .then(data => {
        setPlayers(data);
    })
    .finally(setLoading(false));
}, [])

if (loading) {
    return (
        <div className="h-100dvh w-screen bg-[#0f1111] text-[#f0eee9]">Loading...</div>
    )
}

    return(
        <div className="h-100dvh w-screen bg-[#0f1111]">
            {/*console.log(players)*/}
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

                    <div className="w-[10rem] bg-gray-900 h-[8rem] border-2 border-zinc-500 rounded-lg">
                        <p className="text-[#f0eee9]">Women's Singles</p>
                        <div className="border-1 border-zinc-500"/>
                        <div className="p-4 justify-center">
                            <div className="w-[6rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] items-center">
                                <p className="text-gray-400 text-center">W</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-[16rem] bg-gray-900 h-[8rem] border-2 border-zinc-500 rounded-lg">
                        <p className="text-[#f0eee9]">Men's Doubles</p>
                        <div className="border-1 border-zinc-500"/>
                        <div className="flex justify-between p-4">
                            <div className="w-[6rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] items-center">
                                <p className="text-gray-400 text-center">M</p>
                            </div>
                            <div className="w-[6rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] items-center">
                                <p className="text-gray-400 text-center">M</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-[16rem] bg-gray-900 h-[8rem] border-2 border-zinc-500 rounded-lg">
                        <p className="text-[#f0eee9]">Women's Doubles</p>
                        <div className="border-1 border-zinc-500"/>
                        <div className="flex justify-between p-4">
                            <div className="w-[6rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] items-center">
                                <p className="text-gray-400 text-center">W</p>
                            </div>
                            <div className="w-[6rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] items-center">
                                <p className="text-gray-400 text-center">W</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-[16rem] bg-gray-900 h-[8rem] border-2 border-zinc-500 rounded-lg">
                        <p className="text-[#f0eee9]">Mixed Doubles</p>
                        <div className="border-1 border-zinc-500"/>
                        <div className="flex justify-between p-4">
                            <div className="w-[6rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] items-center">
                                <p className="text-gray-400 text-center">M</p>
                            </div>
                            <div className="w-[6rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] items-center">
                                <p className="text-gray-400 text-center">W</p>
                            </div>
                        </div>
                    </div>

                    {selPlayer != null ? <div className="text-[#f0eee9]">You selected {selPlayer.Name}</div> : <></>}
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
                            <button className="w-[8rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1 hover:bg-lime-700 mb-2" onClick={() => setClicked(true)}>Spin</button>
                        </div>
                    </div>
                    {clicked ? listPlayers() : <></>}
                    {selPlayer != null ? <button className="w-[8rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1 hover:bg-lime-700 mb-2" onClick={() => navigate(`/tournament/${selPlayer.Name}`)}>Start Tournament</button> : <></>}
                </div>
            </div>
        </div>
    )
}

export default Play;