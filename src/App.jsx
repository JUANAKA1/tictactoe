import { useState } from "react";
import Square from "./components/Square";
import confetti from "canvas-confetti";
import { TURNS } from "./constants";
import { checkWinner } from "./logic/board";
import WinnerModal from "./components/WinnerModal";


const App = () => {
  const [board, setBoard] = useState(Array(9).fill(null));

  const [turn, setTurn] = useState(TURNS.X);
  const [winner, setWinner] = useState(null);


  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setTurn(TURNS.X);
    setWinner(null);
  };

  const updateBoard = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);

    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X;
    setTurn(newTurn);
    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      confetti()
      setWinner(newWinner);
    }else if (!newBoard.includes(null)) {
      setWinner(false); // Empate
    }
  };

  return (
    <main className="flex flex-col items-center justify-center h-screen w-[1200px] gap-6">
      <h1 className="text-2xl font-bold">Tic Tac Toe</h1>
      <section className="grid grid-cols-3 gap-2 ">
        {board.map((square, index) => (
          <Square key={index} index={index} updateBoard={updateBoard}>
            {square}
          </Square>
        ))}
      </section>
      <section className="flex gap-4">
        <Square isSelected={turn === TURNS.X}>{TURNS.X}</Square>
        <Square isSelected={turn === TURNS.O}>{TURNS.O}</Square>
      </section>

      <WinnerModal winner={winner} resetGame={resetGame}/>
    </main>
  );
};
export default App;
