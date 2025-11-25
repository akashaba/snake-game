import { useState, useEffect, useRef } from 'react';

const GRID_WIDTH = 20;
const GRID_HEIGHT = 20;
const INITIAL_SPEED = 100;

export const useSnakeGame = () => {
  const [snake, setSnake] = useState([
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ]);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [nextDirection, setNextDirection] = useState({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const gameLoopRef = useRef(null);

  // Generate random food position
  const generateFood = () => {
    let newFood;
    let validPosition = false;
    while (!validPosition) {
      newFood = {
        x: Math.floor(Math.random() * GRID_WIDTH),
        y: Math.floor(Math.random() * GRID_HEIGHT),
      };
      validPosition = !snake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
    }
    return newFood;
  };

  // Reset game
  const resetGame = () => {
    setSnake([
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ]);
    setDirection({ x: 1, y: 0 });
    setNextDirection({ x: 1, y: 0 });
    setFood(generateFood());
    setGameOver(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setGameStarted(false);
  };

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (e) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
          e.preventDefault();
          break;
        case 'ArrowDown':
          if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
          e.preventDefault();
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
          e.preventDefault();
          break;
        case 'ArrowRight':
          if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
          e.preventDefault();
          break;
        case ' ':
          setGameStarted((prev) => !prev);
          e.preventDefault();
          break;
        case 'r':
        case 'R':
          resetGame();
          e.preventDefault();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  // Game loop
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    gameLoopRef.current = setInterval(() => {
      setSnake((prevSnake) => {
        setDirection(nextDirection);
        const newSnake = [...prevSnake];
        const head = { ...newSnake[0] };

        head.x += nextDirection.x;
        head.y += nextDirection.y;

        // Wall collision
        if (
          head.x < 0 ||
          head.x >= GRID_WIDTH ||
          head.y < 0 ||
          head.y >= GRID_HEIGHT
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Self collision
        if (newSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
          setGameOver(true);
          return prevSnake;
        }

        newSnake.unshift(head);

        // Food collision
        if (head.x === food.x && head.y === food.y) {
          setFood(generateFood());
          setScore((prev) => {
            const newScore = prev + 10;
            // Increase speed by 1 level after every 50 points
            if (newScore % 50 === 0 && newScore > 0) {
              setSpeed((currentSpeed) => Math.max(50, currentSpeed - 5));
            }
            return newScore;
          });
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, speed);

    return () => clearInterval(gameLoopRef.current);
  }, [gameStarted, gameOver, food, speed, nextDirection]);

  return {
    snake,
    food,
    gameOver,
    score,
    gameStarted,
    speed,
    resetGame,
    setGameStarted,
    GRID_WIDTH,
    GRID_HEIGHT,
  };
};
