import { type JSX } from "react";

type squareType = {
  id: number;
  clickSquare: () => void;
  value: "X" | "O";
};

function Square({ id, clickSquare, value }: squareType): JSX.Element {
  return (
    <button
      id={`${id}`}
      onClick={clickSquare}
      className ="w-24 h-24 md:w-28 md:h-28 bg-white dark:bg-gray-800 border border-gray-400 dark:border-gray-600 text-3xl md:text-4xl font-bold flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"
    >
      {value}
    </button>
  );
}

export default Square;
