import React from 'react';
import '../styles/Instructions.css';

export function Instructions() {
  return (
    <div className="instructions">
      <p><strong>Controls:</strong></p>
      <p>🎮 Arrow Keys to move</p>
      <p>Space to start/pause</p>
      <p>R to reset</p>
    </div>
  );
}
