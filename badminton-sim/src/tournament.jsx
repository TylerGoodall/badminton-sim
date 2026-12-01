import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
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
const location = useLocation();
const navigate = useNavigate();
const params = useParams();
const [isOpen, setIsOpen] = useState(false);
const [isFinishedOpen, setIsFinishedOpen] = useState(false);
const [tournamentStarted, setTournamentStarted] = useState(false);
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
const eventsNum = {
    "MS": 1,
    "WS": 2,
    "MD": 3,
    "WD": 4,
    "XD": 5
};

const [playerSet1Score, setPlayerSet1Score] = useState();
const [playerSet2Score, setPlayerSet2Score] = useState();
const [playerSet3Score, setPlayerSet3Score] = useState();
const [opponentSet1Score, setOpponentSet1Score] = useState();
const [opponentSet2Score, setOpponentSet2Score] = useState();
const [opponentSet3Score, setOpponentSet3Score] = useState();
const [playerWonPoint, setPlayerWonPoint] = useState(false);
const [opponentWonPoint, setOpponetWonPoint] = useState(false);

const [playerWon, setPlayerWon] = useState(false);
const [eventWins, setEventWins] = useState(0);
const [eventsStats, setEventsStats] = useState([]);
const [roundReached, setRoundReached] = useState([]);
const [modalResolve, setModalResolve] = useState(null);

const waitForModal = () => {
    setIsOpen(true);

    return new Promise((resolve) => {
        setModalResolve(() => resolve);
    })
};

const handleModalClose = () => {
    setIsOpen(false);
    
    if (modalResolve) {
        modalResolve();
        setModalResolve(null);
    }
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

    await delay(100);
    setPlayerWonPoint(false);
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

    await delay(100);
    setOpponetWonPoint(false);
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

    for (let i = 0; i < sets; i++) {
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
                        await delay(100);
                        await handlePlayerSetScoreUpdate(i, playerScore);
                    }
                } else {
                    opponentScore++;
                    if (isPlayer) {
                        await delay(100);
                        await handleOpponentSetScoreUpdate(i, opponentScore);
                    }
                }
            } else {
                if (server == 0) {
                    playerScore++;
                    if (isPlayer) {
                        await delay(100);
                        await handlePlayerSetScoreUpdate(i, playerScore);
                    }
                } else {
                    opponentScore++;
                    if (isPlayer) {
                        await delay(100);
                        await handleOpponentSetScoreUpdate(i, opponentScore);
                    }
                }
                server = 1 - server;
            }

            if (playerScore >= 21 && (playerScore - opponentScore >= 2)) {
                playerSetsWon++;
                break;
            } else if (opponentScore >= 21 && (opponentScore - playerScore >= 2)) {
                opponentSetsWon++;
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

    const score = `${playerSetsWon}-${opponentSetsWon}`;
    return [(playerSetsWon > opponentSetsWon ? players[0] : players[1]), score]
}

const simTournament = async (players, opponents, eventStats, roundReached) => {
    let remainingPlayers;

    if (players.length === 2) {
        let temp = [[...players]];
        remainingPlayers = opponents.concat(temp);
    } else {
        remainingPlayers = opponents.concat(players);
    }

    for (let i = 0; i < 4; i++) {
        let round = {
            round: i,
            opponent: "",
            score: "",
            won: false
        }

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
        remainingPlayers.splice(0, remainingPlayers.length);

        for (let j = 0; j < roundDraw.length; j += 2) {
            const matchPlayers = [roundDraw[j], roundDraw[j+1]]
            const result = await simMatch(matchPlayers, players);
            const winner = result[0];
            const score = result[1];
            round.score = score;
            console.log(`Match ${j/2}: ${matchPlayers[0].Name} - ${matchPlayers[1].Name}`)
            console.log(`Winner: ${winner.Name}, Score: ${score}`);

            if (players.length === 2) {
                //console.log(`match players, ${matchPlayers.length}: ${JSON.stringify(matchPlayers)}`);
                if (matchPlayers.flat().includes(players[0])) {
                    for (let k = 0; k < matchPlayers.length; k++) {
                        if (!matchPlayers[k].flat().includes(players[0])) {
                            round.opponent = `${matchPlayers[k][0].Name},${matchPlayers[k][1].Name}`//matchPlayers[k].flat().toString();
                            break;
                        }
                    }

                    if (!winner.flat().includes(players[0])) {
                        setPlayerWon(false);
                        roundReached = i;
                        await waitForModal();
                    } else {
                        round.won = true;
                    }

                    eventStats.rounds.push(round);
                }
            } else {
                if (matchPlayers.includes(players)) {
                    for (let k = 0; k < matchPlayers.length; k++) {
                        if (matchPlayers[k] !== players) {
                            round.opponent = matchPlayers[k].Name;
                            break;
                        }
                    }

                    if (winner !== players) {
                        setPlayerWon(false);
                        roundReached = i;
                        await waitForModal();
                    } else {
                        round.won = true;
                    }

                    eventStats.rounds.push(round);
                }
            }

            remainingPlayers.push(winner);
        }
    }

    if (players.length === 2) {
        if (remainingPlayers.flat().includes(players[0])) {
            setPlayerWon(true);
            roundReached = 4;
            await waitForModal();
        }
    } else {
        if (remainingPlayers.find(a => a.Name == players.Name)) {
            setPlayerWon(true);
            roundReached = 4;
            await waitForModal();
        }
    }

    console.log(`EVENT STATS: ${JSON.stringify(eventStats)}`);
    console.log(`ROUND REACHED: ${roundReached}`);
    return [eventStats, roundReached];
}

const handleEvent = async () => {
    setTournamentStarted(true);
    let tournamentStats = [];
    let roundsReached = [];
    let eventsWon = 0;
    const allEvents = ["MS", "WS", "MD", "WD", "XD"];
    let playersNotPlayed = [...allPlayers];
    for (let i = 0; i < 5; i++) {
        let eventStats = {
            event: i,
            rounds: []
        };
        let roundReached = 0;

        setEvent(allEvents[i]);
        console.log(`Event ${events[allEvents[i]]} players - ${selected[allEvents[i]].length}: ${selected[allEvents[i]]}`);
        let players;
        let opponents = [];

        if (i > 1) {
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

        playersNotPlayed = playersNotPlayed.filter(a => !opponents.includes(a));
        const result = await simTournament(players, opponents, eventStats, roundReached);
        const stats = result[0];
        tournamentStats.push(stats);
        roundsReached.push(result[1]);
        if (result[1] === 4) {
            eventsWon++;
        }
    }
    console.log(`ALL EVENTS STATS: ${tournamentStats}`);
    setEventsStats([tournamentStats]);
    setRoundReached(roundsReached);
    setEventWins(eventsWon);
    setIsFinishedOpen(true);
}

const handleSummary = () => {
    setIsFinishedOpen(false);
    navigate(`/summary`, {state: {
        eventWins: eventWins,
        players: selected,
        eventsStats: eventsStats,
        roundReached: roundReached
    }})
}

function Doubles(){
    const playerNames = player?.Name.split(",");
    const opponentNames = opponent?.Name.split(",");
    return (
        <div>
            <div className="-translate-y-80 translate-x-45">
                <button className="rounded-full bg-[#f0eee9] w-7 h-7" disabled />
                <p className="text-sm">{playerNames[0]}</p>
            </div>
            <div className="-translate-y-93 translate-x-12">
                <button className="rounded-full bg-[#f0eee9] w-7 h-7" disabled />
                <p className="text-sm">{playerNames[1]}</p>
            </div>
            <div className="-translate-y-49 translate-x-46">
                <button className="rounded-full bg-[#f0eee9] w-7 h-7" disabled />
                <p className="text-sm">{opponentNames[1]}</p>
            </div>
            <div className="-translate-y-62 translate-x-11">
                <button className="rounded-full bg-[#f0eee9] w-7 h-7" disabled />
                <p className="text-sm">{opponentNames[0]}</p>
            </div>
        </div>
    )
};

useEffect(() => {
    setSelected(location.state);
    //setSelected(JSON.parse(params.player));
    fetch('/players.json')
    .then(response => response.json())
    .then(data => {
        setAllPlayers(data);
    })
    .finally(setLoading(false));
}, [])

if (loading) {
    return (
        <div className="h-full w-full bg-[#0f1111] text-[#f0eee9]">Loading...</div>
    )
}

    return (
        <div className="min-h-screen w-screen bg-[#0f1111] overflow-x-hidden">
            <div className="flex flex-col lg:flex-row p-2 sm:p-8 lg:p-12 justify-around max-w-7xl mx-auto">
                <div className="flex flex-col">
                    <div className="flex justify-between items-center">
                        <div className="ml-2 mb-2">
                            <p className="text-[#595959] text-sm mb-2">Event {eventsNum[event]} of 5 </p>
                            <h2 className="text-[#f0eee9] font-bold mb-2">{events[event]}</h2>
                            <h2 className="text-[#f0eee9] font-bold mb-2">{rounds[round]}</h2>
                        </div>
                        {!tournamentStarted && <button className="w-[6rem] h-[2.5rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1 hover:bg-lime-700 mb-2" onClick={handleEvent}>Start</button>}
                    </div>
                    <div className="w-2xs sm:w-md sm:h-[10rem] bg-[#262b2b] rounded-2xl border-1 border-[#595959]">
                        <div className="flex p-2 justify-between">
                            <div className="flex items-center">
                                <p className="text-[#f0eee9] font-bold mr-2">{player?.Overall}</p>
                                <p className="text-sm sm:text-lg text-[#f0eee9] mr-2">{player?.Name}</p>
                                {(event === "MS" || event === "WS") && (selected[event].toString() === player?.Name) ? <p className="text-[#595959]">You</p> : <></>}
                                {(event === "MD" || event === "WD" || event === "XD") && (selected[event].sort().toString() === player?.Name) ? <p className="text-[#595959]">You</p> : <></>}
                            </div>
                            <div className="flex">
                                <div className={`w-[3rem] h-[3rem] sm:w-[4rem] sm:h-[4rem] bg-[#0f1111] ${playerSet1Score >= 21 && (playerSet1Score - opponentSet1Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-[#595959] text-[#f0eee9]`} rounded-xl text-center text-lg place-content-center mr-1`}>{playerSet1Score}</div>
                                <div className={`w-[3rem] h-[3rem] sm:w-[4rem] sm:h-[4rem] bg-[#0f1111] ${playerSet2Score >= 21 && (playerSet2Score - opponentSet2Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-[#595959] text-[#f0eee9]`} rounded-xl text-center text-lg place-content-center mr-1`}>{playerSet2Score}</div>
                                <div className={`w-[3rem] h-[3rem] sm:w-[4rem] sm:h-[4rem] bg-[#0f1111] ${playerSet3Score >= 21 && (playerSet3Score - opponentSet3Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-[#595959] text-[#f0eee9]`} rounded-xl text-center text-lg place-content-center`}>{playerSet3Score}</div>
                            </div>
                        </div>
                        <div className="border-1 border-[#595959]"/>
                        <div className="flex p-2 justify-between">
                            <div className="flex items-center">
                                <p className="text-[#f0eee9] font-bold mr-2">{opponent?.Overall}</p>
                                <p className="text-sm sm:text-lg text-[#f0eee9] mr-2">{opponent?.Name}</p>
                                {(event === "MS" || event === "WS") && (selected[event].toString() === opponent?.Name) ? <p className="text-[#595959]">You</p> : <></>}
                                {(event === "MD" || event === "WD" || event === "XD") && (selected[event].sort().toString() === opponent?.Name) ? <p className="text-[#595959]">You</p> : <></>}
                            </div>
                            <div className="flex">
                                <div className={`w-[3rem] h-[3rem] sm:w-[4rem] sm:h-[4rem] bg-[#0f1111] ${opponentSet1Score >= 21 && (opponentSet1Score - playerSet1Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-[#595959] text-[#f0eee9]`} rounded-xl text-center text-lg place-content-center mr-1`}>{opponentSet1Score}</div>
                                <div className={`w-[3rem] h-[3rem] sm:w-[4rem] sm:h-[4rem] bg-[#0f1111] ${opponentSet2Score >= 21 && (opponentSet2Score - playerSet2Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-[#595959] text-[#f0eee9]`} rounded-xl text-center text-lg place-content-center mr-1`}>{opponentSet2Score}</div>
                                <div className={`w-[3rem] h-[3rem] sm:w-[4rem] sm:h-[4rem] bg-[#0f1111] ${opponentSet3Score >= 21 && (opponentSet3Score - playerSet3Score >= 2) ? `border-2 border-lime-600 text-lime-600` : `border-1 border-[#595959] text-[#f0eee9]`} rounded-xl text-center text-lg place-content-center`}>{opponentSet3Score}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-green-600 w-75 h-100 p-4 mt-4">
                    <svg className="w-full h-full">
                        <rect width={265} height={365} style={{fill: "transparent", strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={'5%'} x2={'5%'} y1={0} y2={'100%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={'95%'} x2={'95%'} y1={0} y2={'100%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={0} x2={'100%'} y1={'5%'} y2={'5%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={0} x2={'100%'} y1={'95%'} y2={'95%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={0} x2={'100%'} y1={'35%'} y2={'35%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={0} x2={'100%'} y1={'65%'} y2={'65%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={0} x2={'100%'} y1={'50%'} y2={'50%'} style={{strokeWidth: 2, stroke: "#f0eee9", strokeDasharray: 5}}/>
                        <line x1={'50%'} x2={'50%'} y1={0} y2={'35%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        <line x1={'50%'} x2={'50%'} y1={'100%'} y2={'65%'} style={{strokeWidth: 2, stroke: "#f0eee9"}}/>
                        {playerWonPoint && <rect width={265} height={182} style={{fill: "#03fc60", opacity: 0.6}}/>}
                        {opponentWonPoint && <rect width={265} height={182} x={0} y={182} style={{fill: "#03fc60", opacity: 0.6}}/>}
                    </svg>
                    {(event === "MS" || event === "WS") ? 
                        <div>
                            <div className="-translate-y-80 translate-x-45">
                                <button className="rounded-full bg-[#f0eee9] w-7 h-7" disabled />
                                <p className="text-sm">{player?.Name}</p>
                            </div>
                            <div className="-translate-y-35 translate-x-13">
                                <button className="rounded-full bg-[#f0eee9] w-7 h-7" disabled />
                                <p className="text-sm">{opponent?.Name}</p>
                            </div>
                        </div> : <></>}
                    {(event === "MD" || event === "WD" || event === "XD") ? <Doubles /> : <></>}
                </div>
            </div>
            
            {isOpen && <Modal isOpen={isOpen} onClose={handleModalClose/*() => setIsOpen(false)*/}>
                {playerWon ? 
                    <p className="text-lime-400 font-bold text-center">You Won</p>
                :
                    <p className="text-red-400 font-bold text-center">You Lost</p>
                }
            </Modal>}

            <Modal isOpen={isFinishedOpen} onClose={handleSummary}>
                <p className="text-[#f0eee9] font-bold text-center">Tournament Finished. Click close to see summary.</p>
            </Modal>
        </div>
    )
};

export default Tournament;