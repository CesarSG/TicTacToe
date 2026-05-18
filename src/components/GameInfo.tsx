import type { GameStatus, SquareValue, GameMode } from '../types'

interface GameInfoProps {
    turn: SquareValue
    status: GameStatus
    currentMove: number
    gameMode: GameMode
    handleGameModeChange: (mode: GameMode) => void
    resetGame: () => void
}

export default function GameInfo({ turn, status, currentMove, gameMode, handleGameModeChange, resetGame }: GameInfoProps) {
    return (
        <section className='container mx-auto py-5'>
            <h1 className='text-center text-xl'>Tic Tac Toe</h1>
            <p className='text-center text-gray-500'>Current turn: {turn}</p>
            <p className='text-center text-gray-500'>Game status: {status}</p>
            <p className='text-center text-gray-500'>Current move: {currentMove}</p>
            <p className='text-center text-gray-500'>Game mode: {gameMode}</p>
            {gameMode !== "selecting" && (
                <div className='flex justify-center mt-4'>
                    <button onClick={resetGame} className='px-4 py-2 bg-blue-500 text-white rounded'>Reset Game</button>
                </div>
            )}
            {gameMode === "selecting" && (
                <>
                    <p className='text-center text-gray-500'>Select a game mode to start playing</p>
                    <div className='flex justify-center gap-4 mt-4'>
                        <button onClick={() => handleGameModeChange("pvp")} className='px-4 py-2 bg-green-500 text-white rounded'>Player vs Player</button>
                        <button onClick={() => handleGameModeChange("pvc")} className='px-4 py-2 bg-purple-500 text-white rounded'>Player vs Computer</button>
                        
                    </div>
                </>
            )}
        </section>
    )
}
