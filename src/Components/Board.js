import Square from './Square';

export default function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) return;

    const nextSquares = squares.slice();

    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }

    onPlay(nextSquares);
  }

  const winInfo = calculateWinner(squares);
  const winner = winInfo?.winner;
  const winningLine = winInfo?.line || [];

  let status;
  if (winner) {
    status = `Congratualtions! Winner is ${winner}`;
  } else if (!squares.includes(null)) {
    status = `Draw`;
  } else {
    status = `Player Turn is ${xIsNext ? 'X' : 'O'}`;
  }

  const boardSize = 3;
  let squaresRows = [];
  
  for (let row = 0; row < boardSize; row++) {
    let boardRow = [];
    for (let col = 0; col < boardSize; col++) {
      const squareIndex = row * boardSize + col;
      boardRow.push(
        <Square 
          key={squareIndex} 
          value={squares[squareIndex]} 
          onSquareClick={() => handleClick(squareIndex)} 
          highlight={winningLine.includes(squareIndex)}
        />
      );
    }
    squaresRows.push(
      <div key={row} className="board-row">
        {boardRow}
      </div>
    );
  }

  return (
    <>
      <div className="status">{status}</div>
      {squaresRows}
    </>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}
