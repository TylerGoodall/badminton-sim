import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function Summary() {
const location = useLocation();
const [eventWins, setEventWins] = useState(0);
const [players, setPlayers] = useState();
const [eventsStats, setEventsStats] = useState();

useEffect(() => {
    setEventWins(location.state.eventWins);
    setPlayers(location.state.players);
    setEventsStats(location.state.eventsStats);
}, [])

    return (
        <div className="w-screen h-full text-[#f0eee9]">
            <p className="text-[#f0eee9]">Summary</p>
            <p className="text-[#f0eee9]">{eventWins}-{5-eventWins}</p>
            <p className="text-[#f0eee9]">{JSON.stringify(players)}</p>
            <p className="text-[#f0eee9]">{JSON.stringify(eventsStats)}</p>
        </div>
    )
}

export default Summary;