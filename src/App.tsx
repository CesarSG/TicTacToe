import { useState, useEffect } from 'react'
import type { GameStatus, SquareValue, GameMode } from './types'
import { checkForWinner, applyMove } from './utils/gameUtils'
import Board from './components/Board'
import GameInfo from './components/GameInfo'
import './App.css'

function App() {

    const [history, setHistory] = useState([Array(9).fill(null)])
    const [status, setStatus] = useState<GameStatus>("playing")
    const [currentMove, setCurrentMove] = useState(0)
    const [turn, setTurn] = useState<SquareValue>("X")
    const [gameMode, setGameMode] = useState<GameMode>("selecting")
    const [winningCombination, setWinningCombination] = useState<number[] | null>(null)

    function resetGame() {
      setHistory([Array(9).fill(null)])
      setStatus("playing")
      setCurrentMove(0)
      setTurn("X")
      setGameMode("selecting")
      setWinningCombination(null)
    }

    function handleGameModeChange(mode: GameMode) {
      setGameMode(mode)
    }

    function computerMove() {
      const lastHistory = history[history.length - 1]
      const emptyPositions = lastHistory.map((value, index) => value === null ? index : null).filter(value => value !== null) as number[]
      
      if(emptyPositions.length === 0) return

      const randomPosition = emptyPositions[Math.floor(Math.random() * emptyPositions.length)]
      const newHistory = [...history, applyMove(lastHistory, randomPosition, "O")]

      setHistory(newHistory)
      setCurrentMove(prev => prev + 1)
      setTurn("X")
    }

    function handleSquareClick(position: number) {
      if (status !== "playing" || gameMode === "selecting" || gameMode === "pvc" && turn === "O") return

      const lastHistory = history[history.length - 1]
      if (lastHistory[position]) return

      const newHistory = [...history, applyMove(lastHistory, position, turn)]

      setHistory(newHistory)
      setCurrentMove(prev => prev + 1)
      setTurn(prev => prev === "X" ? "O" : "X")
    }

    useEffect(() => {
      if(currentMove > 4 && checkForWinner(history[currentMove])){
        const combo = checkForWinner(history[currentMove])
        setWinningCombination(combo)
        setStatus("winner")
      }
    }, [currentMove])

    useEffect(() => {
      if (currentMove === 9 && !checkForWinner(history[currentMove])) {
        setStatus("draw")
      }
      if (gameMode === "pvc" && turn === "O" && status === "playing" && !checkForWinner(history[currentMove])) {
        setTimeout(() => {
          computerMove()
        }, 600)
      }
    }, [turn])

  return (
    <div className="flex min-h-screen justify-center items-center flex-col">
      <GameInfo 
        turn={turn} 
        status={status} 
        currentMove={currentMove} 
        gameMode={gameMode}
        handleGameModeChange={handleGameModeChange}
        resetGame={resetGame}
      />
      <Board 
        handleSquareClick={handleSquareClick}
        history={history[currentMove]}
        winningCombination={winningCombination}
        status={status}
      />
    </div>
  )
}

export default App
