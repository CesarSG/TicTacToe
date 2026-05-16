import type { GameStatus, SquareValue } from '../types'

interface GameInfoProps {
    turn: SquareValue
    status: GameStatus
    currentMove: number
}

export default function GameInfo({ turn, status, currentMove }: GameInfoProps) {
    return (
        <section className='container mx-auto py-5'>
            <h1 className='text-center text-xl'>Tic Tac Toe</h1>
            <p className='text-center text-gray-500'>Current turn: {turn}</p>
            <p className='text-center text-gray-500'>Game status: {status}</p>
            <p className='text-center text-gray-500'>Current move: {currentMove}</p>
        </section>
    )
}
