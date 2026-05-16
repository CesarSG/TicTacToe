import { useState, useEffect } from 'react'
import type { GameStatus, SquareValue } from './types'
import { checkForWinner, applyMove } from './utils/gameUtils'
import Board from './components/Board'
import './App.css'

function App() {

    const [history, setHistory] = useState([Array(9).fill(null)])
    const [status, setStatus] = useState<GameStatus>("playing")
    const [currentMove, setCurrentMove] = useState(0)
    const [turn, setTurn] = useState<SquareValue>("X")

    function handleSquareClick(position: number) {
      if (status !== "playing") return

      const lastHistory = history[history.length - 1]
      if (lastHistory[position]) return

      const newHistory = [...history, applyMove(lastHistory, position, turn)]

      setHistory(newHistory)
      setCurrentMove(prev => prev + 1)
      setTurn(prev => prev === "X" ? "O" : "X")
    }

    useEffect(() => {
      if(currentMove > 4 && checkForWinner(history[currentMove])){
        setStatus("winner")
      }
    }, [currentMove])

    useEffect(() => {
      if (currentMove === 9 && !checkForWinner(history[currentMove])) {
        setStatus("draw")
      }
    }, [turn])

  return (
    <div className="flex min-h-screen justify-center items-center flex-col">
      <section className='container mx-auto py-5'>
        <h1 className='text-center text-xl'>Tic Tac Toe</h1>
        <p className='text-center text-gray-500'>Current turn: {turn}</p>
        <p className='text-center text-gray-500'>Game status: {status}</p>
        <p className='text-center text-gray-500'>Current move: {currentMove}</p>
      </section>

      <Board 
        handleSquareClick={handleSquareClick}
        history={history[currentMove]}
      />
    </div>
  )
}

export default App
