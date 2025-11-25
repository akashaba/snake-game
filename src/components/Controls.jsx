import React from 'react';
import '../styles/Controls.css';

export function Controls({ gameStarted, onStartPause, onReset }) {
  return (
    <div className="controls">
      <button
        className={`start-btn ${gameStarted ? 'active' : ''}`}
        onClick={onStartPause}
      >
        {gameStarted ? '⏸ Pause' : '▶ Start'}
      </button>
      <button className="reset-btn" onClick={onReset}>
        🔄 Reset
      </button>
    </div>
  );
}
