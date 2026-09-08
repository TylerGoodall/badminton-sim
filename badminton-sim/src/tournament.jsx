import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Tournament(){
const params = useParams();
const [player, setPlayer] = useState();
const [remainingPlayers, setRemainingPlayers] = useState([]);
const [loading, setLoading] = useState(true);
const [opponent, setOpponent] = useState();
//const [playerScore, setPlayerScore] = useState([0, null, null]);
//const [opponentScore, setOpponentScore] = useState([0, null, null]);

const [playerSet1Score, setPlayerSet1Score] = useState();
const [playerSet2Score, setPlayerSet2Score] = useState();
const [playerSet3Score, setPlayerSet3Score] = useState();
const [opponentSet1Score, setOpponentSet1Score] = useState();
const [opponentSet2Score, setOpponentSet2Score] = useState();
const [opponentSet3Score, setOpponentSet3Score] = useState();

const getOpponent = (allPlayers) => {
    const randomisePlayers = allPlayers.sort(() => Math.random() - .5);
    const randomPlayer = randomisePlayers.slice(0, 1);
    setOpponent(randomPlayer[0]);
    console.log(JSON.stringify(randomPlayer))
}

const calcWinProb = (stats) => {
    let playerProb = 0.5;

    for (const stat of Object.keys(stats)) {
        if (player.Stats[stat] > opponent.Stats[stat]) {
            playerProb += 0.01
        } else if (player.Stats[stat] < opponent.Stats[stat]) {
            playerProb -= 0.01
        }
    }

    console.log(`Player Prob: ${playerProb}`);
    return playerProb;
}

const wonPoint = (winProb) => {
    return Math.random() < winProb
}

const isMatchOver = (playerSetsWon, opponentSetsWon) => {
    return playerSetsWon == 2 || opponentSetsWon == 2
}

const delay = (ms) => { return new Promise(resolve => setTimeout(resolve, ms))} 

const handlePlayerSetScoreUpdate = (set, newScore) => {
    if (set == 0) {
        setPlayerSet1Score(newScore);
    } else if (set == 1) {
        setPlayerSet2Score(newScore);
    } else if (set == 2) {
        setPlayerSet3Score(newScore);
    }
    /*const newScores = playerScore.map((score, index) => {
        if (index === set) {
            return newScore;
        } else {
            return score;
        }
    });
    setPlayerScore(newScore);*/
    console.log(`New Player Score: ${newScore}`);
}

const handleOpponentSetScoreUpdate = (set, newScore) => {
    if (set == 0) {
        setOpponentSet1Score(newScore);
    } else if (set == 1) {
        setOpponentSet2Score(newScore);
    } else if (set == 2) {
        setOpponentSet3Score(newScore);
    }
    /*const newScores = opponentScore.map((score, index) => {
        if (index === set) {
            return newScore;
        } else {
            return score;
        }
    });
    setOpponentScore(newScore);*/
    console.log(`New Opp Score: ${newScore}`);
}

const simMatch = async () => {
    const sets = 3;
    let playerSetsWon = 0;
    let opponentSetsWon = 0;

    const playerWinProb = calcWinProb(player.Stats); 
    const opponentWinProb = 1 - playerWinProb;

    for (let i = 0; i < sets; i++) {
        if (isMatchOver(playerSetsWon, opponentSetsWon)) {
            break;
        }

        let playerScore = 0;
        let opponentScore = 0;
        let scoreDiff = 0;

        while ((playerScore < 21) && (opponentScore < 21)) {
            if (wonPoint(playerWinProb)) {
                playerScore++;
                //setTimeout(handlePlayerSetScoreUpdate(i, playerScore), 1000);
                await delay(200);
                handlePlayerSetScoreUpdate(i, playerScore);
            } else {
                opponentScore++;
                //setTimeout(handleOpponentSetScoreUpdate(i, opponentScore), 1000);
                await delay(200);
                handleOpponentSetScoreUpdate(i, opponentScore);
            }
            console.log(`Set ${i+1}: ${player.Name}: ${playerScore} - ${opponent.Name}: ${opponentScore}`);

            if (playerScore == 21 && (playerScore - opponentScore >= 2)) {
                playerSetsWon++;
            } else if (opponentScore == 21 && (opponentScore - playerScore >= 2)) {
                opponentSetsWon++;
            } else if (playerScore == 21 && (playerScore - opponentScore < 2)) {
                scoreDiff = playerScore - opponentScore;
            } else if (opponentScore == 21 && (opponentScore - playerScore < 2)) {
                scoreDiff = opponentScore - playerScore;
            }

            if (scoreDiff > 2) {
                while ((scoreDiff < 2) && (playerScore != 30 && opponentScore != 30)) {
                    if (wonPoint(playerWinProb)) {
                        playerScore++;
                        //setTimeout(handlePlayerSetScoreUpdate(i, playerScore), 1000);
                        await delay(200);
                        handlePlayerSetScoreUpdate(i, playerScore);
                        scoreDiff = playerScore - opponentScore;

                        if (scoreDiff == 2) {
                            //change to check server
                            playerSetsWon++
                        }
                    } else {
                        opponentScore++;
                        //setTimeout(handleOpponentSetScoreUpdate(i, opponentScore), 1000);
                        await delay(200);
                        handleOpponentSetScoreUpdate(i, opponentScore);
                        scoreDiff = opponentScore - playerScore;

                        if (scoreDiff == 2) {
                            //change to check server
                            opponentSetsWon++
                        }
                    }
                    console.log(`Set ${i+1}: ${player.Name}: ${playerScore} - ${opponent.Name}: ${opponentScore}`);
                }

                if (playerScore == 29 && opponentScore == 29) {
                    if (wonPoint(playerWinProb)) {
                        playerScore++;
                        //setTimeout(handlePlayerSetScoreUpdate(i, playerScore), 1000);
                        await delay(200);
                        handlePlayerSetScoreUpdate(i, playerScore);
                        playerSetsWon++;
                    } else {
                        opponentScore++;
                        //setTimeout(handleOpponentSetScoreUpdate(i, opponentScore), 1000);
                        await delay(200);
                        handleOpponentSetScoreUpdate(i, opponentScore);
                        opponentSetsWon++;
                    }
                    console.log(`Set ${i+1}: ${player.Name}: ${playerScore} - ${opponent.Name}: ${opponentScore}`);
                }
            }
        }
    }
    console.log(`Winner: ${playerSetsWon > opponentSetsWon ? player.Name : opponent.Name}`);
}

const handleMatch = () => {
    simMatch();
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
            {/*console.log(`Opponent: ${JSON.stringify(opponent)}`)*/}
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
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center mr-1">{playerSet1Score/*playerScore[0]*/}</div>
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center mr-1">{playerSet2Score/*playerScore[1]*/}</div>
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center">{playerSet3Score/*playerScore[2]*/}</div>
                        </div>
                    </div>
                    <div className="border-1 border-gray-600"/>
                    <div className="flex p-2 justify-between">
                        <div className="flex">
                            <p className="text-[#f0eee9] font-bold mr-2">{opponent?.Overall}</p>
                            <p className="text-[#f0eee9] mr-2">{opponent?.Name}</p>
                        </div>
                        <div className="flex">
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center mr-1">{opponentSet1Score/*opponentScore[0]*/}</div>
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center mr-1">{opponentSet2Score/*opponentScore[1]*/}</div>
                            <div className="w-[4rem] h-[4rem] bg-[#0f1111] border-1 border-red-500 text-[#f0eee9] rounded-xl text-center">{opponentSet3Score/*opponentScore[2]*/}</div>
                        </div>
                    </div>
                </div>
            </div>
            <p className="text-[#f0eee9] mb-2">You Selected {player?.Name}</p>
            <p className="text-[#f0eee9]">Your opponent is {opponent?.Name}</p>
            <button className="w-[8rem] bg-lime-600 rounded-lg text-[#f0eee9] p-1 hover:bg-lime-700 mb-2" onClick={handleMatch}>Start Game</button>
        </div>
    )
};

export default Tournament;