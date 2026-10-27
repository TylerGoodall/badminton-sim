import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { createPortal } from "react-dom";

function Modal({isOpen, onClose, children}) {
    if (!isOpen) return null;

    return createPortal(
        <div className="fixed flex bg-zinc-950/50 items-center justify-center top-0 left-0 bottom-0 right-0 z-20">
            <div>
                {children}
            </div>
            <button className="bg-red-500 hover:bg-red-700 text-[#f0eee9] rounded-lg p-0.5 w-[4rem]" onClick={onClose}>Close</button>
        </div>,
        document.body
    );
}

function Tournament() {
const params = useParams();
const [isOpen, setIsOpen] = useState(false);
const [selected, setSelected] = useState();
const [currentPlayer, setCurrentPlayer] = useState();
const [player, setPlayer] = useState();
const [allPlayers, setAllPlayers] = useState([]);
const [loading, setLoading] = useState(true);
const [opponent, setOpponent] = useState();
const rounds = ["Round of 16", "Quarter-Final", "Semi-Final", "Final"];
const [round, setRound] = useState(0);
const events = {
    "MS": "Men's Singles",
    "WS": "Women's Singles",
    "MD": "Men's Doubles",
    "WD": "Women's Doubles",
    "XD": "Mixed Doubles"
};
const [event, setEvent] = useState("MS");

const [playerSet1Score, setPlayerSet1Score] = useState();
const [playerSet2Score, setPlayerSet2Score] = useState();
const [playerSet3Score, setPlayerSet3Score] = useState();
const [opponentSet1Score, setOpponentSet1Score] = useState();
const [opponentSet2Score, setOpponentSet2Score] = useState();
const [opponentSet3Score, setOpponentSet3Score] = useState();
const [playerWonPoint, setPlayerWonPoint] = useState(false);
const [opponentWonPoint, setOpponetWonPoint] = useState(false);

const [playerWon, setPlayerWon] = useState(false);

const getOpponent = (allPlayers) => {
    const randomisePlayers = allPlayers.sort(() => Math.random() - .5);
    const randomPlayer = randomisePlayers.slice(0, 1);
    setOpponent(randomPlayer[0]);
    console.log(JSON.stringify(randomPlayer))
}

const resetScoreboard = () => {
    setPlayerSet1Score();
    setPlayerSet2Score();
    setPlayerSet3Score();
    setOpponentSet1Score();
    setOpponentSet2Score();
    setOpponentSet3Score();
}

const calcTeamAvgStats = (players) => {
    let avgStats = {
        Serve: 0,
        "Serve Return": 0,
        Smash: 0,
        Clear: 0,
        "Drop Shot": 0,
        Lift: 0,
        "Net Shots": 0,
        Drive: 0,
        Defence: 0,
        Forehand: 0,
        Backhand: 0,
        Bevel: 0,
        Panhandle: 0,
        "Shot Selection": 0,
        Composure: 0,
        Anticipation: 0,
        Positioning: 0,
        Motivation: 0,
        Footwork: 0,
        Stamina: 0,
        Speed: 0,
        Agility: 0,
        Reflexes: 0,
        "Natural Fitness": 0,
    }

    for (const stat of Object.keys(players[0].Stats)) {
        avgStats[stat] = Math.floor((players[0].Stats[stat] + players[1].Stats[stat]) / 2)
    }
    return avgStats;
}

const calcWinProb = (players) => {
    let playerProb = 0.5;
    
    if (players.flat().length > 2) {
        const team1AvgStats = calcTeamAvgStats(players[0]);
        const team2AvgStats = calcTeamAvgStats(players[1]);
        for (const stat of Object.keys(team1AvgStats)) {
            if (team1AvgStats[stat] > team2AvgStats[stat]) {
                playerProb += 0.01
            } else if (team1AvgStats[stat] < team2AvgStats[stat]) {
                playerProb -= 0.01
            }
        }
        console.log(`doubles win prob: ${playerProb}`);
    } else {
        for (const stat of Object.keys(players[0].Stats)) {
            if (players[0].Stats[stat] > players[1].Stats[stat]) {
                playerProb += 0.01
            } else if (players[0].Stats[stat] < players[1].Stats[stat]) {
                playerProb -= 0.01
            }
        }
    }

    //console.log(`Player Prob: ${playerProb}`);
    return playerProb;
}

const wonPoint = (winProb) => {
    return Math.random() < winProb
}

const isMatchOver = (playerSetsWon, opponentSetsWon) => {
    return playerSetsWon == 2 || opponentSetsWon == 2
}

const delay = (ms) => { return new Promise(resolve => setTimeout(resolve, ms))} 

const handlePlayerSetScoreUpdate = async (set, newScore) => {
    setPlayerWonPoint(true);
    if (set == 0) {
        setPlayerSet1Score(newScore);
    } else if (set == 1) {
        setPlayerSet2Score(newScore);
    } else if (set == 2) {
        setPlayerSet3Score(newScore);
    }

    await delay(50);
    setPlayerWonPoint(false);
    //console.log(`New Player Score: ${newScore}`);
}

const handleOpponentSetScoreUpdate = async (set, newScore) => {
    setOpponetWonPoint(true);
    if (set == 0) {
        setOpponentSet1Score(newScore);
    } else if (set == 1) {
        setOpponentSet2Score(newScore);
    } else if (set == 2) {
        setOpponentSet3Score(newScore);
    }

    await delay(50);
    setOpponetWonPoint(false);
    //console.log(`New Opp Score: ${newScore}`);
}

const simMatch = async (players, currentPlayer) => {
    let isPlayer = false;

    if (currentPlayer.length === 2) {
        console.log(`include player ${currentPlayer[0].Name}/${currentPlayer[1].Name} : ${players.flat().includes(currentPlayer[0])}`);
        if (players.flat().includes(currentPlayer[0])) {
            console.log(`YOUR SELECTED PLAYER IS PLAYING`);
            isPlayer = true;
            setPlayer({
                Overall: Math.floor((players[0][0].Overall + players[0][1].Overall) / 2),
                Name: `${players[0][0].Name},${players[0][1].Name}`
            });
            setOpponent({
                Overall: Math.floor((players[1][0].Overall + players[1][1].Overall) / 2),
                Name: `${players[1][0].Name},${players[1][1].Name}`
            });
            resetScoreboard();
        }
    } else {
        console.log(`include player ${currentPlayer.Name} : ${players.includes(currentPlayer)}`);
        if (players.includes(currentPlayer)) {
            console.log(`YOUR SELECTED PLAYER IS PLAYING`);
            isPlayer = true;
            setPlayer(players[0]);
            setOpponent(players[1]);
            resetScoreboard();
        }
    }
    
    const sets = 3;
    let playerSetsWon = 0;
    let opponentSetsWon = 0;

    const playerWinProb = calcWinProb(players); 
    const opponentWinProb = 1 - playerWinProb;
    const winProbs = [playerWinProb, opponentWinProb];
    let server = Math.floor(Math.random() * 2);
    //console.log(`Server: ${server}`)

    for (let i = 0; i < sets; i++) {
        //console.log(`Player Sets: ${playerSetsWon}, Opp Sets: ${opponentSetsWon}`);
        if (isMatchOver(playerSetsWon, opponentSetsWon)) {
            break;
        }

        let playerScore = 0;
        let opponentScore = 0;
        let scoreDiff = 0;

        while (true) {
            if (wonPoint(winProbs[server])) {
                if (server == 0) {
                    playerScore++;
                    if (isPlayer) {
                        await delay(200);
                        await handlePlayerSetScoreUpdate(i, playerScore);
                    }
                } else {
                    opponentScore++;
                    if (isPlayer) {
                        await delay(200);
                        await handleOpponentSetScoreUpdate(i, opponentScore);
                    }
                }
            } else {
                if (server == 0) {
                    playerScore++;
                    if (isPlayer) {
                        await delay(200);
                        await handlePlayerSetScoreUpdate(i, playerScore);
                    }
                } else {
                    opponentScore++;
                    if (isPlayer) {
                        await delay(200);
                        await handleOpponentSetScoreUpdate(i, opponentScore);
                    }
                }
                server = 1 - server;
            }
            
            //console.log(`Set ${i+1}: ${player.Name}: ${playerScore} - ${opponent.Name}: ${opponentScore}`);

            if (playerScore >= 21 && (playerScore - opponentScore >= 2)) {
                playerSetsWon++;
                //console.log(`21 Player Sets: ${playerSetsWon}, Opp Sets: ${opponentSetsWon}`);
                break;
            } else if (opponentScore >= 21 && (opponentScore - playerScore >= 2)) {
                opponentSetsWon++;
                //console.log(`21 Player Sets: ${playerSetsWon}, Opp Sets: ${opponentSetsWon}`);
                break;
            } else if (playerScore == 30 && opponentScore == 29) {
                playerSetsWon++;
                break;
            } else if (opponentScore == 30 && playerScore == 29) {
                opponentSetsWon++;
                break;
            }

        }
    }
    //console.log(`Winner: ${playerSetsWon > opponentSetsWon ? player.Name : opponent.Name}`);
    /*if (isPlayer) {
        setPlayerWon(playerSetsWon > opponentSetsWon ? players[0] : players[1]);
        setIsOpen(true);
    }*/

    return (playerSetsWon > opponentSetsWon ? players[0] : players[1])
}

const simTournament = async (players, opponents) => {
    let remainingPlayers;

    if (players.length === 2) {
        let temp = [[...players]];
        remainingPlayers = opponents.concat(temp);
    } else {
        remainingPlayers = opponents.concat(players);
    }
    //console.log(`rem players: ${JSON.stringify(remainingPlayers)}`);
    //console.log(`players: ${JSON.stringify(players)}`);
    for (let i = 0; i < 4; i++) {
        if (players.length === 2) {
            console.log(`is player left: ${remainingPlayers.flat().includes(players[0])}`);
            if (remainingPlayers.flat().includes(players[0])) {
                setRound(i);
            }
        } else {
            if (remainingPlayers.includes(players)) {
                setRound(i);
            }
        }
        console.log(`Remaining Players: ${remainingPlayers.length}`);
        const roundDraw = [...remainingPlayers.sort(() => 0.5 - Math.random())];
        //console.log(`${rounds[i]}`);
        //console.log(`${rounds[i]} Draw: ${JSON.stringify(roundDraw)}`);
        remainingPlayers.splice(0, remainingPlayers.length);

        for (let j = 0; j < roundDraw.length; j += 2) {
            const matchPlayers = [roundDraw[j], roundDraw[j+1]]
            const winner = await simMatch(matchPlayers, players);
            console.log(`Match ${j/2}: ${matchPlayers[0].Name} - ${matchPlayers[1].Name}`)
            console.log(`Winner: ${winner.Name}`);

            if (players.length === 2) {
                console.log(`dou match fin: include ${players[0].Name} ${matchPlayers.flat().includes(players[0])}`)
                if (matchPlayers.flat().includes(players[0])) {
                    console.log(`dou match winner include: ${players[0].Name} ${winner.flat().includes(players[0])}`);
                    if (!winner.flat().includes(players[0])) {
                        setPlayerWon(false);
                        setIsOpen(true);
                        await delay(500);
                    }
                }
            } else {
                if (matchPlayers.includes(players)) {
                    if (winner !== players) {
                        setPlayerWon(false);
                        setIsOpen(true);
                        await delay(500);
                    }
                }
            }

            remainingPlayers.push(winner);
        }
    }

    if (players.length === 2) {
        if (remainingPlayers.flat().includes(players[0])) {
            setPlayerWon(true);
            setIsOpen(true);
            await delay(500);
        }
    } else {
        if (remainingPlayers.find(a => a.Name == players.Name)) {
            setPlayerWon(true);
            setIsOpen(true);
            await delay(500);
        }
    }
}

const handleEvent = async () => {
    const allEvents = ["MS", "WS", "MD", "WD", "XD"];
    let playersNotPlayed = [...allPlayers];
    for (let i = 0; i < 5; i++) {
        setEvent(allEvents[i]);
        console.log(`Event ${events[allEvents[i]]} players - ${selected[allEvents[i]].length}: ${selected[allEvents[i]]}`);
        let players;
        let opponents = [];

        if (i > 1) {
            //console.log(`Player 1: ${selected[allEvents[i]][0]}, Player 2: ${selected[allEvents[i]][1]}`);
            players = allPlayers.filter(a => selected[allEvents[i]].includes(a.Name));

            if (i === 4) {
                let mensOpponents = [...playersNotPlayed.filter(a => !selected[allEvents[i]].includes(a.Name) && a.Gender === players[0].Gender).slice(0, 15).sort(() => 0.5 - Math.random())];
                let womensOpponents = [...playersNotPlayed.filter(a => !selected[allEvents[i]].includes(a.Name) && a.Gender === players[1].Gender).slice(0, 15).sort(() => 0.5 - Math.random())];
                for (let k = 0; k < mensOpponents.length; k++) {
                    opponents.push([mensOpponents[k], womensOpponents[k]]);
                }
            } else {
                let doubleOpponents = [...playersNotPlayed.filter(a => !selected[allEvents[i]].includes(a.Name) && a.Gender === players[0].Gender).slice(0, 30).sort(() => 0.5 - Math.random())];
                for (let j = 0; j < doubleOpponents.length; j+=2) {
                    opponents.push([doubleOpponents[j], doubleOpponents[j+1]]);
                }
            }
            console.log(`duo opp length: ${opponents.length}`);
        } else {
            players = allPlayers.find(a => a.Name === selected[allEvents[i]]);
            setCurrentPlayer(players);
            opponents = [...playersNotPlayed.filter(a => a.Name !== players.Name && a.Gender === players.Gender).slice(0, 15)];
        }
        //console.log(`Players: ${JSON.stringify(players)}`);

        //console.log(`Opp: ${JSON.stringify(opponents)}`);

        playersNotPlayed = playersNotPlayed.filter(a => !opponents.includes(a));
        await simTournament(players, opponents);

        /*let simNextEvent = false;
        while (!simNextEvent) {
            console.log(`modal open: ${isOpen}`);
            if (!isOpen) {
                simNextEvent = true;
            }
        }*/
    }
    //simTournament();
}

function Doubles(){
    const playerNames = player?.Name.split(",");
    const opponentNames = opponent?.Name.split(",");
    return (
        <div>
            <button className="rounded-full bg-rose-500 w-10 h-10 -translate-y-80 translate-x-44" disabled>{playerNames[0]}</button>
            <button className="rounded-full bg-rose-500 w-10 h-10 -translate-y-80 translate-x-2" disabled>{playerNames[1]}</button>
            <button className="rounded-full bg-sky-500 w-10 h-10 -translate-y-23 translate-x-23" disabled>{opponentNames[1]}</button>
            <button className="rounded-full bg-sky-500 w-10 h-10 -translate-y-23 -translate-x-18" disabled>{opponentNames[0]}</button>
        </div>
    )
};

useEffect(() => {
    setSelected(JSON.parse(params.player));
    fetch('/players.json')
    .then(response => response.json())
    .then(data => {
        //setSelected(data.find(a => a.Name == params.player));
        //setPlayer(data.find(a => a.Name == params.player));
        setAllPlayers(data);
        //setRemainingPlayers(data.filter(a => a.Name != params.player));
        //getOpponent(data.filter(a => a.Name !== params.player));
    })
    .finally(setLoading(false));

    //simTournament();
}, [])

if (loading) {
    return (
        <div className="h-100dvh w-screen bg-[#0f1111] text-[#f0eee9]">Loading...</div>
    )
}

    return (
        <div className="h-100dvh w-screen bg-[#0f1111]">
            {/*console.log(`Selected: ${JSON.stringify(selected)}`)*/}
            <div className="flex">
                <div className="flex flex-col">
                    <h2 className="text-[#f0eee9] mb-2">{events[event]}</h2>
                    <h2 className="text-[#f0eee9] mb-2">{rounds[round]}</h2>
                    <div className="w-md h-[10rem] bg-gray-400 rounded-2xl border-1 border-gray-600">
                        <div className="flex p-2 justify-between">
                            <div className="flex">
                                <p className="text-[#f0eee9] font-bold mr-2">{player?.Overall}</p>
                                <p className="text-[#f0eee9] mr-2">{player?.Name}</p>
                                {/*console.log(`is player ${selected[event]} - ${player?.Name}: ${selected[event] === player?.Name}`)*/}
                                {(event === "MS" || event === "WS") && (selected[event].toString() === player?.Name) ? <p className="text-gray-700">You</p> : <></>}
                                {(event === "MD" || event === "WD" || event === "XD") && (selected[event].sort().toString() === player?.Name) ? <p className="text-gray-700">You</p> : <></>}
                            </div>
                            <div className="flex">
                                <div className={`w-[4rem] h-[4rem] bg-[#0f1111] ${playerSet1Score >= 21 && (playerSet1Score - opponentSet1Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-red-500 text-[#f0eee9]`} rounded-xl text-center mr-1`}>{playerSet1Score}</div>
                                <div className={`w-[4rem] h-[4rem] bg-[#0f1111] ${playerSet2Score >= 21 && (playerSet2Score - opponentSet2Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-red-500 text-[#f0eee9]`} rounded-xl text-center mr-1`}>{playerSet2Score}</div>
                                <div className={`w-[4rem] h-[4rem] bg-[#0f1111] ${playerSet3Score >= 21 && (playerSet3Score - opponentSet3Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-red-500 text-[#f0eee9]`} rounded-xl text-center`}>{playerSet3Score}</div>
                            </div>
                        </div>
                        <div className="border-1 border-gray-600"/>
                        <div className="flex p-2 justify-between">
                            <div className="flex">
                                <p className="text-[#f0eee9] font-bold mr-2">{opponent?.Overall}</p>
                                <p className="text-[#f0eee9] mr-2">{opponent?.Name}</p>
                                {/*console.log(`is opponent ${typeof(selected[event])} - ${opponent?.Name} : ${selected[event] === opponent?.Name}`)*/}
                                {(event === "MS" || event === "WS") && (selected[event].toString() === opponent?.Name) ? <p className="text-gray-700">You</p> : <></>}
                                {(event === "MD" || event === "WD" || event === "XD") && (selected[event].sort().toString() === opponent?.Name) ? <p className="text-gray-700">You</p> : <></>}
                            </div>
                            <div className="flex">
                                <div className={`w-[4rem] h-[4rem] bg-[#0f1111] ${opponentSet1Score >= 21 && (opponentSet1Score - playerSet1Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-red-500 text-[#f0eee9]`} rounded-xl text-center mr-1`}>{opponentSet1Score/*opponentScore[0]*/}</div>
                                <div className={`w-[4rem] h-[4rem] bg-[#0f1111] ${opponentSet2Score >= 21 && (opponentSet2Score - playerSet2Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-red-500 text-[#f0eee9]`} rounded-xl text-center mr-1`}>{opponentSet2Score/*opponentScore[1]*/}</div>
                                <div className={`w-[4rem] h-[4rem] bg-[#0f1111] ${opponentSet3Score >= 21 && (opponentSet3Score - playerSet3Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-red-500 text-[#f0eee9]`} rounded-xl text-center`}>{opponentSet3Score/*opponentScore[2]*/}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-green-600 w-75 h-100 p-4 mt-4">
                    <svg className="w-full h-full"/*width={75} height={100}*/>
                        <rect width={265} height={365} style={{fill: "transparent", strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={10} x2={10} y1={0} y2={365} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={255} x2={255} y1={0} y2={365} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={0} x2={265} y1={10} y2={10} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={0} x2={265} y1={355} y2={355} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={0} x2={265} y1={128} y2={128} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={0} x2={265} y1={236} y2={236} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={0} x2={265} y1={182} y2={182} style={{strokeWidth: 2, stroke: "#f0eee9", strokeDasharray: 5}}/>
                        <line x1={132} x2={132} y1={0} y2={128} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={132} x2={132} y1={365} y2={236} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        {playerWonPoint && <rect width={265} height={182} style={{fill: "#03fc60", opacity: 0.6}}/>}
                        {opponentWonPoint && <rect width={265} height={182} x={0} y={182} style={{fill: "#03fc60", opacity: 0.6}}/>}
                    </svg>
                    {(event === "MS" || event === "WS") ? 
                        <div>
                            <button className="rounded-full bg-rose-500 w-10 h-10 -translate-y-80 translate-x-44" disabled>{player?.Name}</button>
                            <button className="rounded-full bg-sky-500 w-10 h-10 -translate-y-23 translate-x-3" disabled>{opponent?.Name}</button>
                        </div> : <></>}
                    {(event === "MD" || event === "WD" || event === "XD") ? <Doubles /> : <></>}
                </div>
            </div>
            <p className="text-[#f0eee9] mb-2">You Selected {player?.Name}</p>
            <p className="text-[#f0eee9]">Your opponent is {opponent?.Name}</p>
            <button className="w-[8rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1 hover:bg-lime-700 mb-2" onClick={handleEvent}>Start Game</button>
            
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
                {playerWon ? 
                    <p className="text-lime-400 font-bold text-center">You Won</p>
                :
                    <p className="text-red-400 font-bold text-center">You Lost</p>
                }
            </Modal>
        </div>
    )
};

export default Tournament;