import { useState } from "react";
import Square from "./components/Square";

export default function Board() {
  const [currentMove, setCurrentMove] = useState(0);
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [winner, setWinner] = useState<null | "X" | "O">(null);
  const [draw, setDraw] = useState(false);

  function handleClick(id: number) {
    if (winner) return;
    let newSquare = squares.slice();
    if (newSquare[id]) return;

    newSquare[id] = getCurrentPlayer();
    setSquares(newSquare);
    setCurrentMove((prev) => prev + 1);

    const checkWinner = checkWin(newSquare);
    if (checkWinner) {
      setWinner(checkWinner);
      console.log(`Winner is: ${winner}`);
    } else if (newSquare.every((sq) => sq !== null)) {
      setDraw(true);
    }
  }

  function getCurrentPlayer(): "X" | "O" {
    return currentMove % 2 === 0 ? "X" : "O";
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setCurrentMove(0);
    setWinner(null);
    setDraw(false);
  }

  function checkWin(newSquare: (null | "X" | "O")[]) {
    console.log("HII", squares, currentMove);

    const winArr: Array<Array<number>> = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < winArr.length; i++) {
      const [a, b, c] = winArr[i];
      if (
        newSquare[a] &&
        newSquare[a] === newSquare[b] &&
        newSquare[a] === newSquare[c]
      ) {
        console.log("HELLO");
        return newSquare[a];
      }
    }
    return null;
  }
  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <h1 className="text-4xl font-bold mb-8">Tic-Tac-Toe</h1>

      <div className="grid grid-cols-3 gap-2">
        {squares.map((value, idx) => (
          <Square
            key={idx}
            id={idx}
            value={value}
            clickSquare={() => handleClick(idx)}
          />
        ))}
      </div>

      {winner && (
        <div className="mt-6 text-2xl font-semibold text-green-600 dark:text-green-400">
          🎉 Winner: {winner} !
        </div>
      )}

      {!winner && draw && (
        <div className="mt-6 text-2xl font-semibold text-yellow-600 dark:text-yellow-400">
           It’s a draw!
        </div>
      )}

      <button
        onClick={resetGame}
        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Play Again
      </button>
    </main>
  );
}
