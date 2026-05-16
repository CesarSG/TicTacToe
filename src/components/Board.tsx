import Square from "./Square"


interface BoardProps {
    handleSquareClick: (position: number) => void
    history: (string | null)[]
}

export default function Board({ handleSquareClick, history }: BoardProps) {

    return (
        <section className='container mx-auto py-5'>
            <div className='container mx-auto grid grid-cols-1 gap-2 w-full md:w-1/2 lg:w-1/3'>
            <div className='flex justify-center gap-2'>
                <Square handleSquareClick={handleSquareClick} history={history} position={0} />
                <Square handleSquareClick={handleSquareClick} history={history} position={1} />
                <Square handleSquareClick={handleSquareClick} history={history} position={2} />
            </div>
            <div className='flex justify-center gap-2'>
                <Square handleSquareClick={handleSquareClick} history={history} position={3} />
                <Square handleSquareClick={handleSquareClick} history={history} position={4} />
                <Square handleSquareClick={handleSquareClick} history={history} position={5} />
            </div>
            <div className='flex justify-center gap-2'>
                <Square handleSquareClick={handleSquareClick} history={history} position={6} />
                <Square handleSquareClick={handleSquareClick} history={history} position={7} />
                <Square handleSquareClick={handleSquareClick} history={history} position={8} />
            </div>
            </div>
        </section>
    )
}