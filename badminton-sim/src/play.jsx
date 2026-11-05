import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoReload } from "react-icons/io5";
import Player from "./components/player";

function Play(){
const [event, setEvent] = useState({Event: "", Gender: ""});
const [players, setPlayers] = useState([]);
const [clicked, setClicked] =  useState(false);
const [showSpin, setShowSpin] = useState(true);
const [reroll, setReroll] = useState(2);
const [selPlayers, setSelPlayers] = useState(0);
const [selPlayer, setSelPlayer] = useState();
const [remainingPlayers, setRemainingPlayers] = useState([]);
const [loading, setLoading] = useState(true);
const navigate = useNavigate();

const [selected, setSelected] = useState({
    MS: "M",
    WS: "W",
    MD: ["M", "M"],
    WD: ["W", "W"],
    XD: ["M", "W"]
});

const genders = {
    "M": "Man",
    "W": "Woman"
}

const events = {
    "MS": "Men's Singles",
    "WS": "Women's Singles",
    "MD": "Men's Doubles",
    "WD": "Women's Doubles",
    "XD": "Mixed Doubles"
};
const [remainingEvents, setRemainingEvents] = useState([
    {Event: "MS", Gender: "M"},
    {Event: "WS", Gender: "W"},
    {Event: "MD", Gender: "M"},
    {Event: "WD", Gender: "W"},
    {Event: "XD", Gender: "M"},
    {Event: "XD", Gender: "W"},
]);

const delay = (ms) => { return new Promise(resolve => setTimeout(resolve, ms))} 

const generatePlayers = () => {
    const allPlayers = []

    for (let i = 0; i < 100; i++) {
        let stats = generatePlayerStats();
        const gender = Math.floor(Math.random() * 2);

        const player = {
            Name: `Player ${i+1}`,
            Stats: stats,
            Overall: calculateOverall(stats),
            Gender: gender == 0 ? "M" : "W",
            Events: gender == 0 ? ["MS", "MD", "XD"] : ["WS", "WD", "XD"]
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

const handleSelectPlayer = (player, event) => {
    setSelPlayer(player);
    setSelPlayers(selPlayers + 1);
    setEvent(event);

    if (event === "MS" || event === "WS" || event === "XD") {
        setRemainingEvents(remainingEvents.filter(a => !(a.Event === event && a.Gender === player.Gender)));
    }
    setRemainingPlayers(remainingPlayers.filter(a => a.Name !== player.Name));

    if (event == "MS") {
        setSelected({
            ...selected,
            MS : player.Name
        });
    } else if (event == "WS") {
        setSelected({
            ...selected,
            WS : player.Name
        });
    } else if (event == "MD") {
        if (selected.MD[0] == "M") {
            setSelected({
            ...selected,
            MD : [player.Name, "M"]
            });
        } else {
            setSelected({
            ...selected,
            MD : [selected.MD[0], player.Name]
            });
            setRemainingEvents(remainingEvents.filter(a => !(a.Event === event && a.Gender === player.Gender)));
        }
    } else if (event == "WD") {
        if (selected.WD[0] == "W") {
            setSelected({
            ...selected,
            WD : [player.Name, "W"]
            });
        } else {
            setSelected({
            ...selected,
            WD : [selected.WD[0], player.Name]
            });
            setRemainingEvents(remainingEvents.filter(a => !(a.Event === event && a.Gender === player.Gender)));
        }
    } else if (event == "XD") {
        if (player.Gender == "M") {
            if (selected.XD[1] === "W") {
                setSelected({
                ...selected,
                XD : [player.Name, "W"]
                });
            } else {
                setSelected({
                ...selected,
                XD : [player.Name, selected.XD[1]]
                });
            }
        } else {
            if (selected.XD[0] === "M") {
                setSelected({
                ...selected,
                XD : ["M", player.Name]
                });
            } else {
                setSelected({
                ...selected,
                XD : [selected.XD[0], player.Name]
                });
            }
        }
    }

    setClicked(false);
    setShowSpin(true);
    console.log(`Selected Player: ${player.Name}, Event: ${event}`);
    console.log(`Object: ${JSON.stringify(selected)}`);
}

function listPlayers() {
    const filteredPlayers = [...remainingPlayers.filter(a => a.Gender === event.Gender)];
    console.log(`filtered players left: ${JSON.stringify(filteredPlayers)}`)
    const randomisePlayers = [...filteredPlayers.sort(() => Math.random() - .5)];
    const randomPlayers = [...randomisePlayers.slice(0, 5)];

    return (
        <div className="grid gap-1">
            {randomPlayers.map(player => 
                <Player player={player} handleSelectPlayer={handleSelectPlayer} remainingEvents={remainingEvents}/>
            )}
        </div>
    )
}

const handleSpin = async () => {
    setShowSpin(false);
    const randomEvent = Math.floor(Math.random() * remainingEvents.length);
    console.log(`Spun event: ${randomEvent}, ${JSON.stringify(remainingEvents[randomEvent])}`)
    setEvent(remainingEvents[randomEvent]);
    //await delay(150);
    setClicked(true);
}

const handleReroll = async () => {
    const newReroll = reroll - 1;
    setReroll(newReroll);
    await handleSpin();
}

useEffect(() => {
    //generatePlayers();
    //setLoading(false);
    fetch('/players.json')
    .then(response => response.json())
    .then(data => {
        setPlayers(data);
        setRemainingPlayers(data);
    })
    .finally(setLoading(false));
}, [])

if (loading) {
    return (
        <div className="h-screen w-full bg-[#0f1111] text-[#f0eee9]">Loading...</div>
    )
}

    return(
        <div className="h-full w-full bg-[#0f1111]">
            {console.log(`Selected: ${JSON.stringify(selected)}`)}
            <div className="flex p-[10rem] justify-center">
                <div className="basis-1/2">
                    <div className="flex gap-6 ml-2 mb-2">
                        <h2 className="text-xl text-[#f0eee9] font-bold">Your Team</h2>
                        <button className="w-[6rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1 hover:bg-lime-700" onClick={() => location.reload()}>Restart<IoReload className="inline ml-1 font-bold"/></button>
                    </div>
                    <div className="flex gap-[1rem] mb-2">
                        <div className="w-[8rem] bg-[#262b2b] h-[8rem] border-2 border-[#595959] rounded-lg justify-center items-center">
                            <p className="text-[#f0eee9] text-sm text-center p-0.5">Men's Singles</p>
                            <div className="border-1 border-[#595959]"/>
                            <div className="w-full h-[6rem] flex justify-center items-center">
                                <div className="w-[4rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] justify-center place-content-center">
                                    <p className="text-[#f0eee9] font-bold text-center">{selected.MS}</p>
                                </div>
                            </div>
                        </div>
                        <div className="w-[8rem] bg-[#262b2b] h-[8rem] border-2 border-[#595959] rounded-lg">
                            <p className="text-[#f0eee9] text-sm text-center p-0.5">Women's Singles</p>
                            <div className="border-1 border-[#595959]"/>
                            <div className="w-full h-[6rem] flex justify-center items-center">
                                <div className="w-[4rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] place-content-center">
                                    <p className="text-[#f0eee9] font-bold text-center">{selected.WS}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="w-[17rem] bg-[#262b2b] h-[8rem] border-2 border-[#595959] rounded-lg mb-2">
                        <p className="text-[#f0eee9] text-sm text-center p-0.5">Men's Doubles</p>
                        <div className="border-1 border-[#595959]"/>
                        <div className="w-full h-[6rem] flex justify-center items-center gap-10">
                            <div className="w-[4rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] place-content-center">
                                <p className="text-[#f0eee9] font-bold text-center">{selected.MD[0]}</p>
                            </div>
                            <div className="w-[4rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] place-content-center">
                                <p className="text-[#f0eee9] font-bold text-center">{selected.MD[1]}</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-[17rem] bg-[#262b2b] h-[8rem] border-2 border-[#595959] rounded-lg mb-2">
                        <p className="text-[#f0eee9] text-sm text-center p-0.5">Women's Doubles</p>
                        <div className="border-1 border-[#595959]"/>
                        <div className="w-full h-[6rem] flex justify-center items-center gap-10">
                            <div className="w-[4rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] place-content-center">
                                <p className="text-[#f0eee9] font-bold text-center">{selected.WD[0]}</p>
                            </div>
                            <div className="w-[4rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] place-content-center">
                                <p className="text-[#f0eee9] font-bold text-center">{selected.WD[1]}</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-[17rem] bg-[#262b2b] h-[8rem] border-2 border-[#595959] rounded-lg mb-2">
                        <p className="text-[#f0eee9] text-sm text-center p-0.5">Mixed Doubles</p>
                        <div className="border-1 border-[#595959]"/>
                        <div className="w-full h-[6rem] flex justify-center items-center gap-10">
                            <div className="w-[4rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] place-content-center">
                                <p className="text-[#f0eee9] font-bold text-center">{selected.XD[0]}</p>
                            </div>
                            <div className="w-[4rem] h-[4rem] border-1 border-dashed border-gray-400 rounded-lg bg-[#0f1111] place-content-center">
                                <p className="text-[#f0eee9] font-bold text-center">{selected.XD[1]}</p>
                            </div>
                        </div>
                    </div>

                    {/*selPlayer != null ? <div className="text-[#f0eee9]">You selected {selPlayer.Name}</div> : <></>*/}
                </div>
                <div className="basis-1/2">
                    {/*selPlayers !== 8 && <div className="flex flex-col">
                        {reroll !== 0 && clicked ? <button className="w-[8rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1 hover:bg-lime-700 mb-2" onClick={handleReroll}>Reroll<IoReload className="inline ml-1 mr-1"/> ({reroll} left)</button> : <></>}
                        <div className="flex flex-col">
                            <div className="flex basis-1/2 mb-2">
                                <p className="text-gray-100 mr-28">Event</p>
                                <p className="text-gray-100">Gender</p>
                            </div>
                            <div className="flex basis-1/2 mb-2">
                                <p className="w-[9rem] h-[2rem] border-2 border-gray-400 bg-gray-200 rounded-lg text-md text-[#0f1111] p-0.5 text-center mr-5">{events[event?.Event]}</p>
                                <p className="w-[5rem] h-[2rem] border-2 border-gray-400 bg-gray-200 rounded-lg text-[#0f1111] p-0.5 text-center">{genders[event?.Gender]}</p>
                            </div>
                        </div>
                        <div className="flex w-[14rem] justify-center">
                            {showSpin && <button className="w-[8rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1 hover:bg-lime-700 mb-2" onClick={handleSpin}>Spin</button>}
                        </div>
                    </div>*/}
                    {clicked ? 
                        <div className="w-xl bg-[#262b2b] border-2 border-[#595959] rounded-lg flex flex-col">
                            <div className="flex justify-between items-center p-2">
                                <div className="flex flex-col">
                                    <div className="flex basis-1/2 mb-1 ml-2">
                                        <p className="text-[#595959] text-sm">Event Spun</p>
                                    </div>
                                    <div className="flex basis-1/2 mb-1">
                                        <p className="w-[9rem] h-[2rem] text-md text-[#f0eee9] text-center">{events[event?.Event]}</p>
                                        <div className="border-1 border-[#595959]"/>
                                        <p className="w-[5rem] h-[2rem] text-[#f0eee9] text-center">{genders[event?.Gender]}</p>
                                    </div>
                                </div>
                                <div>
                                    {reroll !== 0 && clicked ? <button className="w-[8rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1 hover:bg-lime-700 mb-2" onClick={handleReroll}>Reroll<IoReload className="inline ml-1 mr-1"/> ({reroll} left)</button> : <></>}
                                </div>
                            </div>
                            <div className="border-1 border-[#595959] mb-1"/>
                            <div className="p-2">
                                <p className="text-[#f0eee9] mb-2 p-1">Pick any player and then select the event to play them in.</p>
                                {listPlayers()} 
                            </div>
                        </div>
                        : 
                            selPlayers === 8 ? <button className="w-[8rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1 hover:bg-lime-700 mb-2" onClick={() => navigate(`/tournament/${JSON.stringify(selected)}`)}>Start Tournament</button> 
                            : 
                            <div className="flex flex-col">
                                <div className="flex flex-col">
                                    <div className="flex basis-1/2 mb-2">
                                        <p className="text-gray-100 mr-28">Event</p>
                                        <p className="text-gray-100">Gender</p>
                                    </div>
                                    <div className="flex basis-1/2 mb-2">
                                        <p className="w-[9rem] h-[2rem] border-2 border-gray-400 bg-gray-200 rounded-lg text-md text-[#0f1111] p-0.5 text-center mr-5">{events[event?.Event]}</p>
                                        <p className="w-[5rem] h-[2rem] border-2 border-gray-400 bg-gray-200 rounded-lg text-[#0f1111] p-0.5 text-center">{genders[event?.Gender]}</p>
                                    </div>
                                </div>
                                <div className="flex w-[14rem] justify-center">
                                    {showSpin && <button className="w-[8rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1 hover:bg-lime-700 mb-2" onClick={handleSpin}>Spin</button>}
                                </div>
                            </div>
                    }
                </div>
            </div>
        </div>
    )
}

export default Play;