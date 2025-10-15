import { useState } from 'react';
import Player from './Components/Player'; 
import GameBoard from './Components/GameBoard';
import Log from './Components/Log';
import { WINNING_COMBINATIONS } from './winning-combinations';
import GameOver from './Components/GameOver';


const initialGameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
];



function deriveActivePLayer(gameTurns){
  let currentPlayer = 'X';
  if(gameTurns.length > 0 && gameTurns[0].player === 'X'){
    currentPlayer = 'O';  
  }
  return currentPlayer;
}


function App() {
  const [player,setPlayers] = useState({
    X: 'Player 1',
    O: 'Player 2'
  })
  const [gameTurns, setGameTurns] = useState([]); // This will create a state variable to store the number of turns
  const activePlayer = deriveActivePLayer(gameTurns); // This will create a state variable to store the active player


  let gameBoard = [...initialGameBoard.map(array => [...array])];
  for (const turn of gameTurns) {
      const { square, player } = turn;
      gameBoard[square.row][square.col] = player;
  }
let winner = null;
for (const combinations of WINNING_COMBINATIONS) {
  const firstSquareSymbol = gameBoard[combinations[0].row][combinations[0].column];
  const secondSquareSymbol = gameBoard[combinations[1].row][combinations[1].column];
  const thirdSquareSymbol = gameBoard[combinations[2].row][combinations[2].column];

  if (firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSquareSymbol) {
    winner = player[firstSquareSymbol];
  }
}

const hasDraw = gameTurns.length === 9 && !winner;


  function handleSelectSquare(rowIndex, colIndex) {
    setGameTurns((prevTurn) => {
      let currentPlayer = deriveActivePLayer(prevTurn);
      if(prevTurn.length > 0 && prevTurn[0].player === 'X'){
        currentPlayer = 'O';  
      }

      const updatedTurns = [{square: {row: rowIndex, col: colIndex}, player: activePlayer},...prevTurn];
      return updatedTurns;
    })
  }

  function handleRematch() {
    setGameTurns([]);
  }

function handleChangePlayerName(symbol, newName) {
   setPlayers((prevState)=> {
    return {
      ...prevState,
      [symbol]: newName
    } 
  })
}

  return (
    <main>
      <div id='game-container'>
          <ol id='players' className='highlight-player'>
            <Player isActive={activePlayer === 'X'} name={"Player 1"} symbol={"X"} onChangeName={handleChangePlayerName}/>
            <Player isActive={activePlayer === 'O'} name={"Player 2"} symbol={"O"} onChangeName={handleChangePlayerName}/>
          </ol>
          {(winner || hasDraw) && <GameOver onRestart={handleRematch} winner={winner}/>}
          <GameBoard turns={gameTurns} board={gameBoard} onSelectSquare={handleSelectSquare}/>
      </div>
      <Log turns={gameTurns} />
    </main>
  )
}

export default App
