import Board from './Components/Board';
import { useState } from 'react';
export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    let location = '';

    if (move > 0) {
      const prevSquares = history[move - 1];
      let changedIndex = -1;
      for (let i = 0; i < 9; i++) {
        if (squares[i] !== prevSquares[i]) {
          changedIndex = i;
          break;
        }
      }
      
      if (changedIndex !== -1) {
        const row = Math.floor(changedIndex / 3) + 1;
        const col = (changedIndex % 3) + 1;
        location = ` (${row}, ${col})`;
      }
      
      description = `Go to move #${move}${location}`;
    } else {
      description = 'Go to game start';
    }

    if (move === currentMove) {
      return (
        <li key={move}>
          You are at move #{move}{location}
        </li>
      );
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <button onClick={() => setIsAscending(!isAscending)}>
          Sort {isAscending ? 'Descending' : 'Ascending'}
        </button>
        <ol>{isAscending ? moves : moves.slice().reverse()}</ol>
      </div>
    </div>
  );
}
