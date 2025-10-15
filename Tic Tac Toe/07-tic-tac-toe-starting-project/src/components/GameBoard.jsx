// import { useState } from "react";

export default function GameBoard({ onSelectSquare, board }) {

    // const [gameBoard , setGameBoard] = useState(initialGameBoard);

    // function handleSelectSquare(rowIndex , colIndex){
    //     setGameBoard((prevGameBoard)=>{
    //         const updateBoard = [...prevGameBoard.map(innerArray => [...innerArray])]; // so map passes each element as its parameter which in this case is a row we callled it innerArray (its just a name for each element of the initialGameBoard) we then iterate over it using ... and make its deep copy 

    //         // -----------------------------
    //         // The map method passes each element of prevGameBoard (a row) as its parameter to the callback function. We named this parameter innerArray (it's just a placeholder name for each row of prevGameBoard).
    //         // The callback function creates a shallow copy of each row using the spread operator ([...innerArray]). Then, the map method assembles all these copies into a new array.
    //         // Finally, the outer spread operator ([...]) creates a shallow copy of the outer array, ensuring updateBoard is a completely independent copy of the original prevGameBoard. This approach avoids mutating the original state and adheres to React's immutability principles.
    //         // -----------------------------

    //         updateBoard[rowIndex][colIndex] = activePlayerSymbol;
    //         return updateBoard;
    //     });

    //     onSelectSquare();
    // }

    return (
        <ol id="game-board">
            {board.map((row, rowIndex) => (
                <li key={rowIndex}>
                    <ol>
                        {row.map((playerSymbol, colIndex) => (
                            <li key={colIndex}>
                                <button onClick={() => onSelectSquare(rowIndex, colIndex)} disabled={playerSymbol !== null}>{playerSymbol}</button>
                            </li>
                        ))}
                    </ol>
                </li>
            ))}
        </ol>
    );
}
