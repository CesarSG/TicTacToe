interface SquareProps {
    history: (string | null)[]
    handleSquareClick: (position: number) => void
    position: number
    win?: boolean
    winIndex?: number
}

export default function Square({ history, handleSquareClick, position, win, winIndex = -1 }: SquareProps) {

    
    const baseColor = win
        ? 'bg-amber-400 text-white'
        : history[position] === 'X'
            ? 'bg-gray-200'
            : history[position] === 'O'
                ? 'bg-gray-200'
                : 'bg-gray-200'

    const delay = win && winIndex >= 0 ? winIndex * 0.12 : 0

    return (
        <button
            onClick={() => handleSquareClick(position)}
            className={`square w-full aspect-square rounded text-6xl font-bold ${baseColor} ${win ? 'win' : ''}`}
            style={win ? { animationDelay: `${delay}s, ${delay + 0.5}s` } : undefined}
        >
            {history[position] ?? ''}
        </button>
    )
}
