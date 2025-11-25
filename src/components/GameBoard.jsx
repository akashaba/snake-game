import React from 'react';
import '../styles/GameBoard.css';

const CELL_SIZE = 20;

export function GameBoard({ snake, food, gameOver, score }) {
  return (
    <div className="game-board-container">
      <div
        className="game-board"
        style={{
          width: snake.length > 0 ? (20 * CELL_SIZE) : CELL_SIZE,
          height: snake.length > 0 ? (20 * CELL_SIZE) : CELL_SIZE,
        }}
      >
        {/* Render snake */}
        {snake.map((segment, index) => (
          <div
            key={`snake-${index}`}
            className={`snake-segment ${index === 0 ? 'head' : 'body'}`}
            style={{
              left: segment.x * CELL_SIZE,
              top: segment.y * CELL_SIZE,
              width: CELL_SIZE,
              height: CELL_SIZE,
            }}
          />
        ))}

        {/* Render food */}
        <div
          className="food"
          style={{
            left: food.x * CELL_SIZE,
            top: food.y * CELL_SIZE,
            width: CELL_SIZE,
            height: CELL_SIZE,
          }}
        />

        {/* Game over overlay */}
        {gameOver && (
          <div className="game-over-overlay">
            <div className="game-over-text">
              <h2>Game Over!</h2>
              <p>Final Score: {score}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
