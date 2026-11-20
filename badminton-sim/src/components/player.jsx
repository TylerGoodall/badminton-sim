import { useState } from "react";

function Player({player, handleSelectPlayer, remainingEvents}) {
const [showEvents, setShowEvents] = useState(false);
const events = {
    "MS": "Men's Singles",
    "WS": "Women's Singles",
    "MD": "Men's Doubles",
    "WD": "Women's Doubles",
    "XD": "Mixed Doubles"
};
const [eventSelection, setEventSelection] = useState();

const handleClick = () => {
    if (showEvents) {
        setShowEvents(false);
    } else {
        setShowEvents(true);
    }

    let array = [];
    player.Events.forEach(event => {
        if (remainingEvents.find(a => a.Event === event && a.Gender === player.Gender)) {
            array.push(event);
        }
    });

    setEventSelection(array);
}

const handleSelect = (event) => {
    setSelPlayer(player);
    setEvent(events[event])
}

    return (
        <div key={player.Name} className="flex flex-col gap-1 bg-[#404848] hover:bg-[#373d3d] p-1 rounded-md" onClick={handleClick}>
            <div className="flex justify-between">
                <div className="flex justify-center items-center gap-1">
                    <p className={`rounded-md ${player.Gender == "M" ? "bg-[#0e97c9]" : "bg-[#c90e69]"} h-[2rem] w-[2rem] text-[#f0eee9] text-center`}>{player.Overall}</p>
                    <p className="text-[#f0eee9]">{player.Name}</p>
                </div>
                <div className="flex gap-1">
                    {player.Events.map(event => 
                        <div className="rounded-md border-1 border-purple-600 text-xs text-purple-600 p-1 bg-[#0f1111] h-[1.75rem]">{event}</div>
                    )}
                </div>
            </div>
            {showEvents && 
            <div className="flex gap-2">
                {eventSelection.map(event => 
                    <div key={event} className="bg-cyan-700 hover:bg-cyan-800 border-1 w-fit h-[1.5rem] sm:h-[2rem] border-cyan-900 p-1 rounded-md">
                        <p className="text-[#f0eee9] text-[0.53rem] sm:text-sm hover:cursor-pointer mr-1" onClick={() => handleSelectPlayer(player, event)}>{events[event]}</p>
                    </div>
                )}
            </div>}
        </div>
    )
}

export default Player;