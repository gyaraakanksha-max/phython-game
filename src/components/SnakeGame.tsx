import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

type Point = { x: number; y: number };

function generateFood(snake: Point[]): Point {
  let newFood: Point;
  let isOccupied = true;
  while (isOccupied) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    isOccupied = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
  }
  // @ts-ignore - guaranteed to be assigned
  return newFood;
}

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const directionRef = useRef<Point>(INITIAL_DIRECTION);
  const lastProcessedDirectionRef = useRef<Point>(INITIAL_DIRECTION);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    directionRef.current = INITIAL_DIRECTION;
    lastProcessedDirectionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setHasStarted(true);
  };

  const moveSnake = useCallback(() => {
    if (gameOver) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + directionRef.current.x,
        y: head.y + directionRef.current.y,
      };

      lastProcessedDirectionRef.current = directionRef.current;

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [gameOver, food]);

  useEffect(() => {
    if (gameOver) {
      if (score > highScore) {
        setHighScore(score);
      }
      return;
    }
    
    // Speed increases slightly as score goes up
    const currentSpeed = Math.max(50, BASE_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, currentSpeed);
    return () => clearInterval(intervalId);
  }, [moveSnake, gameOver, score, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver && e.key === 'Enter') {
        startGame();
        return;
      }
      if (gameOver) return;

      const { x: lastX, y: lastY } = lastProcessedDirectionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (lastY !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (lastY !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (lastX !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (lastX !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  return (
    <div className="flex flex-col items-center">
      
      <div className="flex w-full justify-between items-end mb-4 px-2">
        <div className="flex flex-col">
          <span className="text-pink-500 font-mono text-xs uppercase tracking-widest">Score</span>
          <span className="text-cyan-400 font-mono text-3xl font-bold leading-none">{score}</span>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-gray-500 font-mono text-xs uppercase tracking-widest flex items-center gap-1">
            <Trophy size={10} /> High Score
          </span>
          <span className="text-white/80 font-mono text-xl font-bold leading-none">{highScore}</span>
        </div>
      </div>

      <div className="relative p-2 rounded-lg bg-black/80 border border-cyan-500/30 shadow-[0_0_30px_rgba(34,211,238,0.2)] backdrop-blur-sm">
        
        {/* Game Grid */}
        <div 
          className="grid gap-[1px] bg-gray-900 border border-gray-800"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(100vw - 2rem, 400px)',
            height: 'min(100vw - 2rem, 400px)',
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some(segment => segment.x === x && segment.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={cn(
                  "w-full h-full",
                  isHead ? "bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)] rounded-sm z-10 relative" :
                  isSnake ? "bg-cyan-500/80 shadow-[0_0_5px_rgba(34,211,238,0.5)] rounded-sm" : 
                  isFood ? "bg-pink-500 rounded-full shadow-[0_0_10px_rgba(236,72,153,0.8)] animate-pulse scale-75" : 
                  "bg-black/40"
                )}
              />
            );
          })}
        </div>

        {/* Overlay */}
        {gameOver && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm rounded-lg">
            {!hasStarted ? (
              <div className="text-center">
                <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 mb-6 drop-shadow-[0_0_10px_rgba(236,72,153,0.5)]">
                  NEON SNAKE
                </h2>
                <button 
                  onClick={startGame}
                  className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-black transition-all duration-200 bg-cyan-400 font-mono rounded-full hover:bg-white hover:shadow-[0_0_20px_rgba(34,211,238,0.8)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 uppercase tracking-widest gap-2"
                >
                  <Play size={18} fill="currentColor" />
                  Insert Coin
                </button>
              </div>
            ) : (
              <div className="text-center">
                <h2 className="text-3xl font-bold text-pink-500 mb-2 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]">GAME OVER</h2>
                <p className="text-gray-300 font-mono mb-6">Final Score: <span className="text-cyan-400 font-bold">{score}</span></p>
                <button 
                  onClick={startGame}
                  className="group relative inline-flex items-center justify-center px-6 py-2 font-bold text-black transition-all duration-200 bg-pink-500 font-mono rounded-full hover:bg-white hover:shadow-[0_0_20px_rgba(236,72,153,0.8)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 uppercase tracking-widest gap-2"
                >
                  <RotateCcw size={16} />
                  Play Again
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="mt-6 text-gray-500 font-mono text-xs flex gap-4 uppercase tracking-widest">
        <span>Use WASD or Arrows</span>
      </div>
    </div>
  );
}
