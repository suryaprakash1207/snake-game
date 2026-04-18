import React from 'react';
import { useSnakeGame } from '../hooks/useSnakeGame';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCcw, Play, Pause } from 'lucide-react';

export const SnakeGame: React.FC = () => {
  const {
    snake,
    food,
    isGameOver,
    score,
    highScore,
    isPaused,
    setIsPaused,
    resetGame,
    GRID_SIZE
  } = useSnakeGame();

  return (
    <div className="flex flex-col items-center w-full max-w-[420px]">
      {/* Game Stats Bar */}
      <div className="w-full bg-[#050505]/90 border border-white/10 p-4 rounded-t-xl flex justify-between items-center font-digital text-sm">
        <div className="flex items-center gap-3">
          <Trophy size={14} className="text-yellow-500 glitch-text-heavy" />
          <span className="text-white/40 uppercase font-digital">HIGH:</span>
          <span className="text-white font-bold tracking-widest font-digital glitch-text-heavy">{highScore.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white/40 uppercase font-digital">SCORE:</span>
          <span className="text-cyan-400 font-bold tracking-widest text-lg font-digital glitch-text-heavy">{score.toString().padStart(4, '0')}</span>
        </div>
      </div>

      {/* Game Board Container */}
      <div className="relative group w-full">
        <div 
          className="relative bg-black/90 border-x border-b border-white/10 rounded-b-xl overflow-hidden"
          style={{
            aspectRatio: '1/1',
            display: 'grid',
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
          }}
        >
          {/* Background Grid Lines */}
          <div className="absolute inset-0 grid pointer-events-none opacity-5" 
            style={{ 
              gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, 
              gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` 
            }}>
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-white/50" />
            ))}
          </div>

          {/* Food */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="absolute rounded-full shadow-[0_0_15px_#ff00ff]"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x / GRID_SIZE) * 100}%`,
              top: `${(food.y / GRID_SIZE) * 100}%`,
              backgroundColor: '#ff00ff',
              zIndex: 10
            }}
          />

          {/* Snake */}
          {snake.map((segment, index) => (
            <div
              key={`${index}-${segment.x}-${segment.y}`}
              className="absolute transition-all duration-75"
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${(segment.x / GRID_SIZE) * 100}%`,
                top: `${(segment.y / GRID_SIZE) * 100}%`,
                backgroundColor: index === 0 ? '#00f7ff' : '#00a8ad',
                borderRadius: index === 0 ? '4px' : '2px',
                zIndex: 20,
                opacity: 1 - (index / snake.length) * 0.4,
                boxShadow: index === 0 ? '0 0 10px #00f7ff' : 'none'
              }}
            />
          ))}

          {/* Overlays */}
          <AnimatePresence>
            {(isGameOver || isPaused) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center"
              >
                {isGameOver ? (
                  <>
                    <h3 className="text-magenta-500 font-bold text-3xl mb-2 tracking-tighter">GAME OVER</h3>
                    <p className="text-white/60 mb-6 font-mono text-sm leading-relaxed">SYSTEM CRITICAL FAILURE<br/>SCORE DETECTED: {score}</p>
                    <button
                      onClick={resetGame}
                      className="flex items-center gap-2 bg-magenta-600 hover:bg-magenta-500 text-white px-6 py-3 rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,0,229,0.4)]"
                    >
                      <RefreshCcw size={20} />
                      REBOOT SYSTEM
                    </button>
                  </>
                ) : (
                  <>
                    <h3 className="text-cyan-400 font-bold text-3xl mb-2 tracking-tighter">PAUSED</h3>
                    <p className="text-white/60 mb-6 font-mono text-sm uppercase tracking-widest">Awaiting user input</p>
                    <button
                      onClick={() => setIsPaused(false)}
                      className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,247,255,0.4)]"
                    >
                      <Play size={20} fill="currentColor" />
                      RESUME
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Controls Help */}
      <div className="flex gap-4 font-mono text-[10px] text-white/30 uppercase tracking-widest">
        <span>[WASD] / [ARROWS] MOVE</span>
        <span>[SPACE] PAUSE</span>
      </div>
    </div>
  );
};
