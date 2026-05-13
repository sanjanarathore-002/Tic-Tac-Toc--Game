import React, { useState } from "react";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";

import { useLocation } from "react-router-dom";
import "./Main.css";
import OIP from "../assets/OIP.jpg";

const Main = () => {
  const location = useLocation();
  const { playerX, playerO } = location.state || {
    playerX: "Player X",
    playerO: "Player O",
  };

  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXturn, setXTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [open, setOpen] = useState(false);

  const [prevBoard, setPrevBoard] = useState(null);
  const [prevTurn, setPrevTurn] = useState(true);
  const [canUndo, setCanUndo] = useState(false);

  const [lastWinner, setLastWinner] = useState("X"); // Winner starts next

  const renderSquare = (index) => (
    <button className="square" onClick={() => handleClick(index)}>
      {board[index]}
    </button>
  );

  const handleClick = (index) => {
    if (board[index] || winner) return;

    setPrevBoard([...board]);
    setPrevTurn(isXturn);
    setCanUndo(true);

    const newBoard = [...board];
    newBoard[index] = isXturn ? "X" : "O";
    setBoard(newBoard);

    const win = checkWinner(newBoard);

    if (win) {
      const winPlayer = newBoard[win[0]];
      setWinner(winPlayer);
      setLastWinner(winPlayer);
      setTimeout(() => setOpen(true), 300);
      return;
    }

    if (newBoard.every((cell) => cell !== null)) {
      setWinner("Draw");
      setTimeout(() => setOpen(true), 300);
      return;
    }

    setXTurn(!isXturn);
  };

  const checkWinner = (b) => {
    const combos = [
      [0, 1, 2],[3, 4, 5],[6, 7, 8],
      [0, 3, 6],[1, 4, 7],[2, 5, 8],
      [0, 4, 8],[2, 4, 6],
    ];

    for (let [a, b1, c] of combos) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) return [a, b1, c];
    }
    return null;
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setOpen(false);
    setPrevBoard(null);
    setCanUndo(true);
    setXTurn(lastWinner === "X");
  };

  const HandleUndo = () => {
    if (!canUndo) return;
    setBoard(prevBoard);
    setXTurn(prevTurn);
    setWinner(null);
    setOpen(false);
    setCanUndo(false);
  };

  return (
    <>
      <div className="matrix-container">
        <div className="matrix-grid min-h-screen flex items-center justify-center px-4">
          <div className="app">

            <h1 className="title">Tic Tac Toe</h1>

            <div className="game-layout grid grid-cols-2 md:justify-between">

              {/* Player X */}
              <div className="player text-center">
                <img src={OIP} className={isXturn ? "active-player" : "inactive-player"} />
                <p>{isXturn ? `${playerX}'s Turn (X)` : "Waiting"}</p>
              </div>

              {/* Player O */}
              <div className="player text-center">
                <img src={OIP} className={!isXturn ? "active-player" : "inactive-player"} />
                <p>{!isXturn ? `${playerO}'s Turn (O)` : "Waiting"}</p>
              </div>

              {/* Board */}
              <div className="board col-span-2">
                <div className="board-row">{renderSquare(0)}{renderSquare(1)}{renderSquare(2)}</div>
                <div className="board-row">{renderSquare(3)}{renderSquare(4)}{renderSquare(5)}</div>
                <div className="board-row">{renderSquare(6)}{renderSquare(7)}{renderSquare(8)}</div>
              </div>
            </div>

          
      <h2 className="status">
        {winner === "Draw"
          ? "Match Draw"
          : winner
          ? `Winner: ${winner}`
          : `Player: ${isXturn ? "X" : "O"}`}
      </h2>


            <div className="flex gap-4 sm:flex-col md:flex-row">
              <button onClick={handleReset} className="bg-green-500 px-6 py-3 rounded-lg text-white">
                Restart
              </button>

              <button
                onClick={HandleUndo}
                disabled={!canUndo}
                className={`px-6 py-3 rounded-lg text-white ${canUndo ? "bg-yellow-500" : "bg-gray-600"}`}
              >
                Undo
              </button>
            </div>

          </div>
        </div>
      </div>

  
      <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/60" />
        <div className="fixed inset-0 flex items-center justify-center">
          <DialogPanel className="bg-gray-800 p-6 rounded-lg text-white">
            <DialogTitle className="text-xl font-bold">Game Result</DialogTitle>
            <p className="mt-3">
              {winner === "Draw"
                ? "Match Draw 🤝"
                : winner === "X"
                ? `🏆 ${playerX} Wins`
                : `🏆 ${playerO} Wins`}
            </p>
            <button
              onClick={handleReset}
              className="mt-4 bg-green-500 px-6 py-2 rounded"
            >
              Play Again
            </button>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
};

export default Main;
