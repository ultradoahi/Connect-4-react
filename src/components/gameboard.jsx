
import { useState } from "react";
import FakeDisk from "./selecting-disk";
import Disk from "./disk";


function GameBoard(){
    
    let [wins,setWins] = useState([0,0]);
    let [limit,setLimit] = useState([6,6,6,6,6,6,6,6]);
    let [winner,setWinner] = useState(0);
    let [over,setOver] = useState(false);
    let [started,setStart] = useState(false);
    let [player,setPlayer] = useState(0);
    let [gameboardMap,setGameboard] = useState([
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0]
    ]);
    let [x,setX] = useState(100);
    let [y,setY] = useState(100);
    let [ind,setInd] = useState(null);

    function checkWinner(board,row,col){
        let player = board[row][col];
        if(!player) return null;

        let directions = [
            [0,1],
            [1,0],
            [1,1],
            [1,-1],
        ];

        for(let [dr,dc] of directions){
            let count = 1;

            count += checkDirection(board,row,col,dr,dc,player);
            count += checkDirection(board,row,col,-dr,-dc,player);

            if(count >= 4) {
                wins[player-1] += 1;
                gameOver()
                return player
            };
        }
        return null;
    }

    function checkDirection(board,r,c,dr,dc,player){
        let count = 0;
        let currR = r + dr;
        let currC = c + dc;

        while(
            currR >= 0 && currR < board.length &&
            currC >= 0 && currC < board[0].length &&
            board[currR][currC] === player
        ){
            count++;
            currR += dr;
            currC += dc;
        }
        return count;
    }

    function toggle(){
        let val = 3 - player;
        setPlayer(val);
        return player;
    }

    function dropDisk(e){
        if(limit[ind]){
            let newGameboard = [...gameboardMap]
            newGameboard[limit[ind]-1][ind] = toggle();
            setGameboard(newGameboard);
            setWinner(checkWinner(gameboardMap,limit[ind]-1,ind));
            let newLimit = [...limit];
            newLimit[ind] -= 1;
            setLimit(newLimit);
        }
    }

    function gameOver(){
        setOver(true);
        setInd(0);
        setPlayer(0);
    }
    
    function selecting(e){
        if(e.target.offsetWidth + e.target.offsetLeft <= 800){
            setInd(+e.target.dataset.id);
        }
    }  
    
    function playAgain(){
        setLimit([6,6,6,6,6,6,6,6]);
        setGameboard([
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0]
        ]);
        setOver(false);
        setPlayer(3 - winner)
    }
    
    return (
        <>
        <section className="game-wrapper">
            <section className="column-selector"  onClick={() => {dropDisk(event)}}>
                <div className="select-card" data-id={0} onMouseOver={() => {selecting(event)}}>
                    {ind === 0 && !over ? <div className="disk" style={{backgroundColor:player == 1 ? "yellow" : "red"}}></div> : null}
                </div>
                <div className="select-card" data-id={1} onMouseOver={() => {selecting(event)}}>
                    {ind === 1 && !over ? <div className="disk" style={{backgroundColor:player == 1 ? "yellow" : "red"}}></div> : null}
                </div>
                <div className="select-card" data-id={2} onMouseOver={() => {selecting(event)}}>
                    {ind === 2 && !over ? <div className="disk" style={{backgroundColor:player == 1 ? "yellow" : "red"}}></div> : null}
                </div>
                <div className="select-card" data-id={3} onMouseOver={() => {selecting(event)}}>
                    {ind === 3 && !over ? <div className="disk" style={{backgroundColor:player == 1 ? "yellow" : "red"}}></div> : null}
                </div>
                <div className="select-card" data-id={4} onMouseOver={() => {selecting(event)}}>
                    {ind === 4 && !over ? <div className="disk" style={{backgroundColor:player == 1 ? "yellow" : "red"}}></div> : null}
                </div>
                <div className="select-card" data-id={5} onMouseOver={() => {selecting(event)}}>
                    {ind === 5 && !over ? <div className="disk" style={{backgroundColor:player == 1 ? "yellow" : "red"}}></div> : null}
                </div>
                <div className="select-card" data-id={6} onMouseOver={() => {selecting(event)}}>
                    {ind === 6 && !over ? <div className="disk" style={{backgroundColor:player == 1 ? "yellow" : "red"}}></div> : null}
                </div>
                <div className="select-card" data-id={7} onMouseOver={() => {selecting(event)}}>
                    {ind === 7 && !over ? <div className="disk" style={{backgroundColor:player == 1 ? "yellow" : "red"}}></div> : null}
                </div>
            </section>
            <section className="gameboard" >
                {gameboardMap.map((row,rowId) => {
                    return(
                        <div className="row" key={rowId}>
                            {row.map((col,colId) => {
                                return(
                                    <div className="card" key={colId}>
                                        {colId === ind && rowId === limit[ind]-1 && !over ? <FakeDisk current={player}></FakeDisk> : col !== 0 && col ?  <Disk color={col == 1 ? "yellow" : "red"}></Disk> : ""} 
                                    </div>
                                )
                            })}
                        </div>
                    )
                })}
            </section>
                <div className={!started || over ? "overlay" : "not-overlay"}></div>
        </section>
        <section className="game-info">
            <div className="player-turn">
                <div className={player === 2 ? "red turn" : "red"}>
                    <div style={{backgroundColor:"red"}}></div>
                    <p>Red</p>
                </div>
                <div className={player === 1 ? "yellow turn" : "yellow"}>
                    <p>Yellow</p>
                    <div style={{backgroundColor:"yellow"}}></div>
                </div>
            </div>
            <div className="score">
                <p>{wins[1]}</p>
                <div className="two-dots">
                    <span></span>
                    <span></span>
                </div>
                <p>{wins[0]}</p>
            </div>
            <div className={!started ? "info" : "info hide"}>
                <h2>How to play:</h2>
                <p>This is connect-4 a game which you try to connect 4 pieces horizontally,vertically or diagonally by dropping them from above, Two players take turns playing until the objective is reached</p>
                <p>To play select a column to drop your piece in from the up-most row that look seperated from the other rows and click.</p>
                <div className="action">
                    <button onClick={(e) => {setStart(true); setPlayer(1)}}>Start</button>
                </div>
            </div>
            <div className={winner > 0 && winner && over ? "announcement" : "announcement hide"}>
                <p>{winner === 1 ? "Yellow won" : "Red won"}</p>
                <button onClick={playAgain}>Play again</button>
            </div>
        </section>
        </>
    )
}

export default GameBoard;