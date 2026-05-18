import { WINNING_COMBINATIONS } from '../constants'
import type { SquareValue } from '../types'

export function applyMove(board: SquareValue[], position: number, turn: SquareValue): SquareValue[] {
  return board.map((square, pos) => pos === position ? turn : square)
}

export function checkForWinner(board: SquareValue[]): number[] | null {
  return WINNING_COMBINATIONS.find(([a, b, c]) =>
    board[a] !== null && board[a] === board[b] && board[b] === board[c]
  ) ?? null
}
