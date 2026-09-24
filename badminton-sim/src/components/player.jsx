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
    //console.log(`Remaining Events: ${JSON.stringify(remainingEvents)}`);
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

    //console.log(`player events based on remaining: ${JSON.stringify(array)}`);
    setEventSelection(array);
}

const handleSelect = (event) => {
    setSelPlayer(player);
    setEvent(events[event])
}

    return (
        <div key={player.Name} className="flex flex-col gap-1 bg-red-700 hover:bg-red-900 p-1 rounded-md" onClick={handleClick}>
            <div className="flex justify-between">
                <div className="flex gap-1">
                    <p className="rounded-md bg-lime-700 p-2 h-[2rem] text-[#f0eee9]">{player.Overall}</p>
                    <p className="text-[#f0eee9]">{player.Name}</p>
                    <p className="text-gray-700">{player.Gender == "M" ? "Man" : "Woman"}</p>
                </div>
                <div className="flex">
                    {player.Events.map(event => 
                        <div className="rounded-md border-1 border-purple-600 text-xs text-purple-600 p-1 bg-[#0f1111] h-[1.75rem]">{event}</div>
                    )}
                </div>
            </div>
            {showEvents && 
            <div className="flex gap-2">
            {eventSelection.map(event => 
                <div key={event} className="bg-cyan-700 hover:bg-cyan-800 border-1 w-fit h-[2rem] border-cyan-900 p-1 rounded-md">
                    <p className="text-[#f0eee9] text-sm hover:cursor-pointer mr-1" onClick={() => handleSelectPlayer(player, event)}>{events[event]}</p>
                </div>
            )}
            {/*player.Events.map(event => 
                {remainingEvents.find(a => a.Event === events[event]) ?
                <div key={event} className="bg-cyan-700 hover:bg-cyan-800 border-1 w-fit h-[2rem] border-cyan-900 p-1 rounded-md">
                    <p className="text-[#f0eee9] text-sm hover:cursor-pointer mr-1" onClick={() => handleSelectPlayer(player, event)}>{events[event]}</p>
                    {console.log(`Event: ${event}, ${events[event]}`)}
                </div>
                : <></>}
            )*/}
            </div>}
        </div>
    )
}

export default Player;