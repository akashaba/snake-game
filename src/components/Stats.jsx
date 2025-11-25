import React from 'react';
import '../styles/Stats.css';

export function Stats({ score, speed }) {
  return (
    <div className="stats">
      <div className="stat-item">
        <span className="label">Score:</span>
        <span className="value">{score}</span>
      </div>
      <div className="stat-item">
        <span className="label">Speed Level:</span>
        <span className="value">{Math.round((100 - speed) / 5)}</span>
      </div>
    </div>
  );
}
