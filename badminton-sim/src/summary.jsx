import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Summary() {
const location = useLocation();
const navigate = useNavigate();
const [loading, setLoading] = useState(true);
const [eventWins, setEventWins] = useState(0);
const [players, setPlayers] = useState();
const [roundReached, setRoundReached] = useState();
const [eventsStats, setEventsStats] = useState();

const eventsArr = ["MS", "WS", "MD", "WD", "XD"]
const events = ["Men's Singles", "Women's Singles", "Men's Doubles", "Women's Doubles", "Mixed Doubles"];
const rounds = ["R16", "QF", "SF", "Final"];
const roundsFullName = ["Round of 16", "Quarter-Final", "Semi-Final", "Runner Up", "Winner"];

useEffect(() => {
    setEventWins(location.state.eventWins);
    setPlayers(location.state.players);
    setEventsStats(location.state.eventsStats);
    setRoundReached(location.state.roundReached);
    setLoading(false);
}, [])

if (loading) {
    return (
        <div>Loading...</div>
    )
}

    return (
        <div className="w-screen h-full p-5">
            <div className="w-md h-full mx-auto p-4">
                <p className="mb-4 text-5xl font-bold text-center text-[#f0eee9]">{eventWins}-{5-eventWins}</p>
                <div className="flex gap-2">
                    {roundReached.map(round =>
                        <div key={round} className="w-full h-auto flex flex-col">
                            <p className="text-[#f0eee9] font-bold text-center">{eventsArr[roundReached.indexOf(round)]}</p>
                            {round === 4 ? 
                                <div className="w-full h-[1rem] bg-lime-500 rounded-full"></div> 
                            : 
                                <div className="w-full h-[1rem] border-1 border-red-500 rounded-full"></div>}
                            <p className="text-sm text-[#f0eee9] text-center">{roundsFullName[round]}</p>
                        </div>
                    )}
                </div>
                <div className="mb-4 flex justify-between">
                    <div className="flex flex-col rounded-lg border-2 border-[#595959] p-2">
                        <p className="text-lime-500 text-center font-bold">{eventWins}</p>
                        <p className="text-[#595959] text-center">Events Won</p>
                    </div>
                    <div className="flex flex-col rounded-lg border-2 border-[#595959] p-2">
                        <p className="text-red-500 text-center font-bold">{5-eventWins}</p>
                        <p className="text-[#595959] text-center">Events Lost</p>
                    </div>
                </div>
                <div className="h-auto flex flex-col mb-4 rounded-lg border-2 border-[#595959] p-4">
                    <p className="text-lg font-bold text-[#595959] mb-4">Your Team</p>
                    {eventsArr.map(event =>
                        <div key={event} className="w-full h-auto flex flex-col">
                            {(event === "MD" || event === "WD" || event === "XD") ? 
                                <div className="flex flex-col">
                                    <div className="flex gap-2 mb-1">
                                        <p className={`${event === "MD" ? "text-sky-500" : event === "WD" ? "text-rose-500" : "text-purple-500"}`}>{event}</p>
                                        <p className="text-[#f0eee9]">{players[event][0]}</p>
                                    </div>
                                    <div className="flex gap-2 mb-1">
                                        <p className={`${event === "MD" ? "text-sky-500" : event === "WD" ? "text-rose-500" : "text-purple-500"}`}>{event}</p>
                                        <p className="text-[#f0eee9]">{players[event][1]}</p>
                                    </div>
                                </div> 
                            : 
                                <div className="flex gap-2 mb-1">
                                    <p className={`${event === "MS" ? "text-sky-500" : "text-rose-500"}`}>{event}</p>
                                    <p className="text-[#f0eee9]">{players[event]}</p>
                                </div>}
                        </div>
                    )}
                </div>
                <div className="rounded-lg border-2 border-[#595959] p-4 mb-4">
                    <p className="text-lg font-bold text-[#595959] mb-4 ">Your Path</p>
                    {console.log(JSON.stringify(eventsStats))}
                    {events.map(event =>
                        <div key={event} className="w-full h-auto flex flex-col">
                            <p className="text-xs font-bold text-[#595959] mb-2">{event}</p>
                            {eventsStats[0][events.indexOf(event)].rounds.map(round =>
                                <div key={round.round} className={`flex justify-between border-2 rounded-lg p-1 ${round.won ? "border-lime-500" : "border-red-500" } mb-1`}>
                                    <div className="flex gap-2">
                                        <p className="text-[#f0eee9] font-bold">{rounds[round.round]}</p>
                                        <p className="text-[#f0eee9]">{round.opponent}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <p className="text-[#f0eee9] font-bold">{round.score}</p>
                                        {round.won ? 
                                            <p className="text-[#f0eee9] font-bold">W</p> 
                                        : 
                                            <p className="text-[#f0eee9] font-bold">L</p>}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
                <button className="w-full h-auto rounded-lg bg-lime-700 hover:bg-lime-800 hover:cursor-pointer text-[#f0eee9] p-2" onClick={() => navigate("/play")}>New Run</button>
            </div>
        </div>
    )
}

export default Summary;