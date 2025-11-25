import React from 'react';
import { useSnakeGame } from './hooks/useSnakeGame';
import { GameBoard } from './components/GameBoard';
import { Stats } from './components/Stats';
import { Controls } from './components/Controls';
import { Instructions } from './components/Instructions';
import './App.css';

export default function SnakeGame() {
  const {
    snake,
    food,
    gameOver,
    score,
    gameStarted,
    speed,
    resetGame,
    setGameStarted,
  } = useSnakeGame();

  return (
    <div className="game-container">
      <div className="game-wrapper">
        <h1>🐍 Snake Game</h1>
        
        <Stats score={score} speed={speed} />
        <GameBoard snake={snake} food={food} gameOver={gameOver} score={score} />
        <Controls 
          gameStarted={gameStarted} 
          onStartPause={() => setGameStarted(!gameStarted)}
          onReset={resetGame}
        />
        <Instructions />
      </div>
    </div>
  );
}
