interface SquareProps {
    history: (string | null)[]
    handleSquareClick: (position: number) => void
    position: number
}

export default function Square({ history, handleSquareClick, position }: SquareProps) {
    return (
        <button onClick={() => handleSquareClick(position)} className='w-full aspect-square bg-gray-200 rounded'>{history[position] ?? ''}</button>
    )
}