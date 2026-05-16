
interface BoardProps {
    handleSquareClick: (position: number) => void
    history: (string | null)[][]
}

export default function Board({ handleSquareClick, history }: BoardProps) {

    return (
        <section className='container mx-auto py-5'>
            <div className='container mx-auto grid grid-cols-1 gap-2 w-full md:w-1/2 lg:w-1/3'>
            <div className='flex justify-center gap-2'>
                <button onClick={() => handleSquareClick(0)} className='w-full aspect-square bg-gray-200 rounded'>{history[0]}</button>
                <button onClick={() => handleSquareClick(1)} className='w-full aspect-square bg-gray-200 rounded'>{history[1]}</button>
                <button onClick={() => handleSquareClick(2)} className='w-full aspect-square bg-gray-200 rounded'>{history[2]}</button>
            </div>
            <div className='flex justify-center gap-2'>
                <button onClick={() => handleSquareClick(3)} className='w-full aspect-square bg-gray-200 rounded'>{history[3]}</button>
                <button onClick={() => handleSquareClick(4)} className='w-full aspect-square bg-gray-200 rounded'>{history[4]}</button>
                <button onClick={() => handleSquareClick(5)} className='w-full aspect-square bg-gray-200 rounded'>{history[5]}</button>
            </div>
            <div className='flex justify-center gap-2'>
                <button onClick={() => handleSquareClick(6)} className='w-full aspect-square bg-gray-200 rounded'>{history[6]}</button>
                <button onClick={() => handleSquareClick(7)} className='w-full aspect-square bg-gray-200 rounded'>{history[7]}</button>
                <button onClick={() => handleSquareClick(8)} className='w-full aspect-square bg-gray-200 rounded'>{history[8]}</button>
            </div>
            </div>
        </section>
    )
}