import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Tournament(){
const params = useParams();
const [player, setPlayer] = useState();
const [remainingPlayers, setRemainingPlayers] = useState([]);
const [loading, setLoading] = useState(true);
const [opponent, setOpponent] = useState();
const [playerScore, setPlayerScore] = useState([0, null, null]);
const [opponentScore, setOpponentScore] = useState([0, null, null]);

const getOpponent = (allPlayers) => {
    const randomisePlayers = allPlayers.sort(() => Math.random() - .5);
    const randomPlayer = randomisePlayers.slice(0, 1);
    setOpponent(randomPlayer[0]);
    console.log(JSON.stringify(randomPlayer))
}

useEffect(() => {
    fetch('/players.json')
    .then(response => response.json())
    .then(data => {
        setPlayer(data.find(a => a.Name = params.player));
        setRemainingPlayers(data.filter(a => a.Name != params.player));
        getOpponent(data.filter(a => a.Name != params.player));
    })
    .finally(setLoading(false));
}, [])

if (loading) {
    return (
        <div className="h-100dvh w-screen bg-[#0f1111] text-[#f0eee9]">Loading...</div>
    )
}

    return (
        <div className="h-100dvh w-screen bg-[#0f1111]">
            {console.log(`Opponent: ${JSON.stringify(opponent)}`)}
            <div className="flex flex-col">
                <h2 className="text-[#f0eee9] mb-2">Tournament</h2>
                <div className="w-md h-[10rem] bg-gray-400 rounded-2xl border-1 border-gray-600">
                    <div className="flex p-2 justify-between">
                        <div className="flex">
                            <p className="text-[#f0eee9] font-bold mr-2">{player?.Overall}</p>
                            <p className="text-[#f0eee9] mr-2">{player?.Name}</p>
                            <p className="text-gray-700">You</p>
                        </div>
                        <div className="flex">
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center mr-1">{playerScore[0]}</div>
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center mr-1">{playerScore[1]}</div>
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center">{playerScore[2]}</div>
                        </div>

                    </div>
                    <div className="border-1 border-gray-600"/>
                    <div className="flex p-2 justify-between">
                        <div className="flex">
                            <p className="text-[#f0eee9] font-bold mr-2">{opponent?.Overall}</p>
                            <p className="text-[#f0eee9] mr-2">{opponent?.Name}</p>
                        </div>
                        <div className="flex">
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center mr-1">{opponentScore[0]}</div>
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center mr-1">{opponentScore[1]}</div>
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center">{opponentScore[2]}</div>
                        </div>
                    </div>
                </div>
            </div>
            <p className="text-[#f0eee9] mb-2">You Selected {player?.Name}</p>
            <p className="text-[#f0eee9]">Your opponent is {opponent?.Name}</p>
        </div>
    )
};

export default Tournament;