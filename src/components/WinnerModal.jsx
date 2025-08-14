import Square from "./Square";

const WinnerModal = ({ winner, resetGame }) => {
  if (winner === null) return null;
  const winnerText = winner === false ? "Empate" : `Ganó:`;
  return (
    <section className="absolute top-0 left-0 bg-black/50 flex items-center justify-center w-[100vw] h-[100vh]">
      <div className="bg-zinc-800 w-[300px] h-[320px] flex flex-col items-center justify-center border gap-6 rounded-lg p-4">
        <h2>{winnerText}</h2>
        <header className="flex flex-col items-center gap-4">
          {winner && <Square>{winner}</Square>}
          <footer className="w-full">
            <button
              onClick={resetGame}
              className="bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              Empesar de nuevo
            </button>
          </footer>
        </header>
      </div>
    </section>
  );
};
export default WinnerModal;
