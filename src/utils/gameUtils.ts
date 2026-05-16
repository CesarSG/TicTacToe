import { WINNING_COMBINATIONS } from '../constants'
import type { SquareValue } from '../types'

export function applyMove(board: SquareValue[], position: number, turn: SquareValue): SquareValue[] {
  return board.map((square, pos) => pos === position ? turn : square)
}

export function checkForWinner(board: SquareValue[]): boolean {
  return WINNING_COMBINATIONS.some(([a, b, c]) =>
    board[a] !== null && board[a] === board[b] && board[b] === board[c]
  )
}
