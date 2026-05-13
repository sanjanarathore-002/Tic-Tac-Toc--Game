import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EnterName.css";

const EnterName = () => {
  const [playerX, setPlayerX] = useState("");
  const [playerO, setPlayerO] = useState("");

  const [errorX, setErrorX] = useState("");
  const [errorO, setErrorO] = useState("");

  const navigate = useNavigate();

  const onlyAlphabets = (value) => {
    return value.replace(/[^a-zA-Z ]/g, "");
  };

  const handleXChange = (e) => {
    const value = onlyAlphabets(e.target.value);
    setPlayerX(value);

    if (!value.trim()) {
      setErrorX("Player X name is required");
    } else {
      setErrorX("");
    }
  };

  const handleOChange = (e) => {
    const value = onlyAlphabets(e.target.value);
    setPlayerO(value);

    if (!value.trim()) {
      setErrorO("Player O name is required");
    } else {
      setErrorO("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;

    if (!playerX.trim()) {
      setErrorX("Player X name is required");
      valid = false;
    }

    if (!playerO.trim()) {
      setErrorO("Player O name is required");
      valid = false;
    }

    if (!valid) return;

    navigate("/main", {
      state: { playerX, playerO }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black px-4">
      <div className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-2xl w-full max-w-md border border-white/20 ">
        <h1 className="text-3xl font-extrabold text-center mb-8 text-white">
          🎮 Enter Player Names
        </h1>
<br /><br />
        <form onSubmit={handleSubmit} className="space-y-4 flex flex-col items-center justify-center">

          {/* Player X */}
          <input
            type="text"
            placeholder="Player X Name"
            value={playerX}
            onChange={handleXChange}
            className="px-4 py-3 rounded-lg bg-black/60 text-white border border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <br />
          {errorX && <p className="text-red-400 text-sm">{errorX}</p>}
<br />
          {/* Player O */}
          <input
            type="text"
            placeholder="Player O Name"
            value={playerO}
            onChange={handleOChange}
            className="px-4 py-3 rounded-lg bg-black/60 text-white border border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
          /><br></br>
          {errorO && <p className="text-red-400 text-sm">{errorO}</p>}
<br />
          <button
            type="submit"
            className="mt-4 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold tracking-wide transition active:scale-95"
          >
            Start Game
          </button>
          <br />
         

        </form>
      </div>
    </div>
  );
};

export default EnterName;
