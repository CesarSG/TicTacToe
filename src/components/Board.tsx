import Square from "./Square"
import type { GameStatus } from "../types"


interface BoardProps {
    handleSquareClick: (position: number) => void
    history: (string | null)[]
    winningCombination: number[] | null
    status: GameStatus
}

export default function Board({ handleSquareClick, history, winningCombination, status }: BoardProps) {
    const winProps = (pos: number) => ({
        win: winningCombination?.includes(pos) ?? false,
        winIndex: winningCombination?.indexOf(pos) ?? -1,
    })

    return (
        <section className='container mx-auto py-5'>
            <div className={`container mx-auto grid grid-cols-1 gap-2 w-full md:w-1/2 lg:w-1/3 ${status === "draw" ? "draw" : ""}`}>
                <div className={`flex justify-center gap-2`}>
                    <Square handleSquareClick={handleSquareClick} history={history} position={0} {...winProps(0)} />
                    <Square handleSquareClick={handleSquareClick} history={history} position={1} {...winProps(1)} />
                    <Square handleSquareClick={handleSquareClick} history={history} position={2} {...winProps(2)} />
                </div>
                <div className={`flex justify-center gap-2 ${status === "draw" ? "draw" : ""}`}>
                    <Square handleSquareClick={handleSquareClick} history={history} position={3} {...winProps(3)} />
                    <Square handleSquareClick={handleSquareClick} history={history} position={4} {...winProps(4)} />
                    <Square handleSquareClick={handleSquareClick} history={history} position={5} {...winProps(5)} />
                </div>
                <div className={`flex justify-center gap-2 ${status === "draw" ? "draw" : ""}`}>
                    <Square handleSquareClick={handleSquareClick} history={history} position={6} {...winProps(6)} />
                    <Square handleSquareClick={handleSquareClick} history={history} position={7} {...winProps(7)} />
                    <Square handleSquareClick={handleSquareClick} history={history} position={8} {...winProps(8)} />
                </div>
            </div>
        </section>
    )
}