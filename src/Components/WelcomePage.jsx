import React from "react";
import ticTacToe from "../assets/TicTacToe.jpg";
import { Link } from "react-router";
import "./WelcomePage.css";

const WelcomePage = () => {
  return (
    <div className="matrix-container">
      <div className="matrix-grid min-h-screen flex items-center justify-center px-4">
        
        <div className="
          flex 
          flex-col 
          lg:flex-row 
          items-center 
          justify-between 
          gap-10  
          text-white
          w-full
          max-w-6xl
        ">
          
          {/* Image Section */}
          <div className="flex justify-center">
            <img
              src={ticTacToe}
              alt="Tic Tac Toe"
              className="
                w-56 
                sm:w-64 
                md:w-72 
                lg:w-80 
                rounded-lg 
                shadow-lg
              "
            />
          </div>

          {/* Text Section */}
          <div className="text-center lg:text-left">
            <h1 className="
              text-4xl 
              sm:text-5xl 
              md:text-6xl 
              lg:text-7xl 
              font-bold 
              text-green-400 
              mb-6
            ">
              Welcome to <br className="hidden lg:block" />
              Tic Tac Toe Game
            </h1>
        <br /><br />
            <Link to="/entername">
              <button
                id="Start"
                className="
                  bg-green-500 
                  hover:bg-green-600 
                  px-8 
                  py-3 
                  rounded 
                  text-lg 
                  font-semibold 
                  transition
                "
              >
                Start Game
              </button>
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};

export default WelcomePage;
