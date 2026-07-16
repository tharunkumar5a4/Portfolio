import React, { useState, useEffect } from 'react';
import { RefreshCw, User, Cpu } from 'lucide-react';

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [gameMode, setGameMode] = useState('cpu'); // 'cpu' or 'pvp'
  const [scores, setScores] = useState({ x: 0, o: 0, ties: 0 });
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState([]);

  // Winning combinations
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
  ];

  // Calculate winner
  const checkWinner = (squares) => {
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] };
      }
    }
    if (squares.every(sq => sq !== null)) {
      return { winner: 'tie', line: [] };
    }
    return { winner: null, line: [] };
  };

  // Handle cell click
  const handleClick = (index) => {
    if (board[index] || winner || (gameMode === 'cpu' && !isXNext)) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);

    const result = checkWinner(newBoard);
    if (result.winner) {
      setWinner(result.winner);
      setWinningLine(result.line);
      updateScores(result.winner);
    } else {
      setIsXNext(!isXNext);
    }
  };

  // CPU move automation
  useEffect(() => {
    if (gameMode === 'cpu' && !isXNext && !winner) {
      const timer = setTimeout(() => {
        makeCPUMove();
      }, 500); // Small realistic delay
      return () => clearTimeout(timer);
    }
  }, [board, isXNext, gameMode, winner]);

  // Scoring updater
  const updateScores = (gameWinner) => {
    if (gameWinner === 'X') {
      setScores(prev => ({ ...prev, x: prev.x + 1 }));
    } else if (gameWinner === 'O') {
      setScores(prev => ({ ...prev, o: prev.o + 1 }));
    } else if (gameWinner === 'tie') {
      setScores(prev => ({ ...prev, ties: prev.ties + 1 }));
    }
  };

  // CPU Smart Logic
  const makeCPUMove = () => {
    const emptyIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null);
    if (emptyIndices.length === 0) return;

    let targetIndex = null;

    // 1. Can CPU Win in this turn?
    for (let i = 0; i < emptyIndices.length; i++) {
      const idx = emptyIndices[i];
      const tempBoard = [...board];
      tempBoard[idx] = 'O'; // CPU symbol is 'O'
      if (checkWinner(tempBoard).winner === 'O') {
        targetIndex = idx;
        break;
      }
    }

    // 2. Can CPU block player from winning?
    if (targetIndex === null) {
      for (let i = 0; i < emptyIndices.length; i++) {
        const idx = emptyIndices[i];
        const tempBoard = [...board];
        tempBoard[idx] = 'X'; // Player symbol is 'X'
        if (checkWinner(tempBoard).winner === 'X') {
          targetIndex = idx;
          break;
        }
      }
    }

    // 3. Take Center if available
    if (targetIndex === null && board[4] === null) {
      targetIndex = 4;
    }

    // 4. Take Corners if available
    if (targetIndex === null) {
      const corners = [0, 2, 6, 8].filter(idx => board[idx] === null);
      if (corners.length > 0) {
        targetIndex = corners[Math.floor(Math.random() * corners.length)];
      }
    }

    // 5. Random fallback
    if (targetIndex === null) {
      targetIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    }

    const newBoard = [...board];
    newBoard[targetIndex] = 'O';
    setBoard(newBoard);

    const result = checkWinner(newBoard);
    if (result.winner) {
      setWinner(result.winner);
      setWinningLine(result.line);
      updateScores(result.winner);
    } else {
      setIsXNext(true);
    }
  };

  // Restart Board
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine([]);
  };

  // Reset scores completely
  const resetScores = () => {
    resetGame();
    setScores({ x: 0, o: 0, ties: 0 });
  };

  return (
    <div className="tictactoe-widget glass-panel">
      {/* Settings bar */}
      <div className="game-settings">
        <div className="game-modes">
          <button
            className={`mode-btn ${gameMode === 'cpu' ? 'active' : ''}`}
            onClick={() => { setGameMode('cpu'); resetScores(); }}
          >
            <Cpu size={14} /> VS Bot
          </button>
          <button
            className={`mode-btn ${gameMode === 'pvp' ? 'active' : ''}`}
            onClick={() => { setGameMode('pvp'); resetScores(); }}
          >
            <User size={14} /> Local PvP
          </button>
        </div>
        <button className="reset-all-btn" onClick={resetScores} title="Reset Scoreboard">
          <RefreshCw size={14} />
        </button>
      </div>

      {/* Turn Indicator */}
      <div className="turn-indicator">
        {winner ? (
          winner === 'tie' ? (
            <span className="tie-announcement">It's a Draw!</span>
          ) : (
            <span className="win-announcement">
              Winner: <strong className={winner === 'X' ? 'x-color' : 'o-color'}>{winner}</strong>!
            </span>
          )
        ) : (
          <span>
            Turn:{' '}
            <strong className={isXNext ? 'x-color' : 'o-color'}>
              {isXNext ? 'X' : 'O'} {gameMode === 'cpu' && !isXNext ? '(Thinking...)' : ''}
            </strong>
          </span>
        )}
      </div>

      {/* Board */}
      <div className="game-board">
        {board.map((cell, idx) => {
          const isWinningCell = winningLine.includes(idx);
          return (
            <button
              key={idx}
              className={`board-cell glass-panel ${cell ? 'filled' : ''} ${isWinningCell ? 'winning' : ''}`}
              onClick={() => handleClick(idx)}
              disabled={cell !== null || winner !== null}
            >
              {cell && (
                <span className={cell === 'X' ? 'cell-x' : 'cell-o'}>
                  {cell}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Reset Board CTA */}
      {(winner || board.some(cell => cell !== null)) && (
        <button className="btn btn-primary board-reset-cta" onClick={resetGame}>
          Play Again
        </button>
      )}

      {/* Scoreboard */}
      <div className="scoreboard">
        <div className="score-card x-score">
          <span className="score-label">X {gameMode === 'cpu' ? '(You)' : '(Player 1)'}</span>
          <span className="score-val">{scores.x}</span>
        </div>
        <div className="score-card tie-score">
          <span className="score-label">Ties</span>
          <span className="score-val">{scores.ties}</span>
        </div>
        <div className="score-card o-score">
          <span className="score-label">O {gameMode === 'cpu' ? '(Bot)' : '(Player 2)'}</span>
          <span className="score-val">{scores.o}</span>
        </div>
      </div>

      <style>{`
        .tictactoe-widget {
          width: 100%;
          max-width: 450px;
          border-radius: var(--radius-lg);
          padding: 24px;
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          text-align: center;
        }

        .game-settings {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          border-bottom: 1px solid var(--glass-border);
          padding-bottom: 12px;
        }

        .game-modes {
          display: flex;
          gap: 6px;
        }

        .mode-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          cursor: pointer;
          border: 1px solid var(--glass-border);
          transition: all var(--transition-fast);
        }

        .mode-btn:hover {
          color: var(--text-primary);
          border-color: var(--color-primary);
        }

        .mode-btn.active {
          background: rgba(99, 102, 241, 0.15);
          color: var(--color-primary);
          border-color: var(--color-primary);
        }

        .reset-all-btn {
          color: var(--text-muted);
          padding: 6px;
          cursor: pointer;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
        }

        .reset-all-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.05);
        }

        .turn-indicator {
          margin-bottom: 20px;
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .x-color {
          color: var(--color-primary);
        }

        .o-color {
          color: var(--color-secondary);
        }

        .win-announcement {
          font-size: 1.1rem;
          font-weight: 700;
        }

        .tie-announcement {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-muted);
        }

        .game-board {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 24px;
          aspect-ratio: 1;
        }

        .board-cell {
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-md);
          background: rgba(0, 0, 0, 0.15);
          border: 1px solid var(--glass-border);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        :root.light .board-cell {
          background: rgba(255, 255, 255, 0.4);
        }

        .board-cell:hover:not(:disabled) {
          border-color: var(--color-primary);
          background: rgba(99, 102, 241, 0.05);
          transform: scale(1.02);
        }

        .board-cell.winning {
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(6, 182, 212, 0.25) 100%);
          border-color: var(--color-primary);
          box-shadow: 0 0 15px var(--glow-primary);
        }

        .cell-x, .cell-o {
          font-family: var(--font-heading);
          font-size: 2.2rem;
          font-weight: 800;
          display: block;
          animation: drop-in 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }

        .cell-x {
          color: var(--color-primary);
          text-shadow: 0 0 15px rgba(99, 102, 241, 0.25);
        }

        .cell-o {
          color: var(--color-secondary);
          text-shadow: 0 0 15px rgba(6, 182, 212, 0.25);
        }

        @keyframes drop-in {
          from {
            opacity: 0;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .board-reset-cta {
          width: 100%;
          margin-bottom: 24px;
        }

        .scoreboard {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .score-card {
          padding: 10px 8px;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .score-label {
          font-size: 0.75rem;
          font-weight: 500;
        }

        .score-val {
          font-family: var(--font-heading);
          font-size: 1.2rem;
          font-weight: 700;
        }

        .x-score {
          background: rgba(99, 102, 241, 0.1);
          color: var(--color-primary);
          border: 1px solid rgba(99, 102, 241, 0.15);
        }

        .tie-score {
          background: rgba(156, 163, 175, 0.1);
          color: var(--text-secondary);
          border: 1px solid rgba(156, 163, 175, 0.15);
        }

        .o-score {
          background: rgba(6, 182, 212, 0.1);
          color: var(--color-secondary);
          border: 1px solid rgba(6, 182, 212, 0.15);
        }
      `}</style>
    </div>
  );
};

export default TicTacToe;
