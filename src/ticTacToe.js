/**
 * Determines Tic Tac Toe winner
 * @param {Array<Array<'X'|'O'|null>>} board
 * @returns {'X'|'O'|'Tie'|'In Progress'}
 */
export function checkTicTacToeWinner(board) {
  if (!Array.isArray(board) || board.length !== 3) {
    throw new Error("Invalid board");
  }

  const lines = [];

  for (let i = 0; i < 3; i++) {
    lines.push(board[i]); // rows
    lines.push([board[0][i], board[1][i], board[2][i]]); // cols
  }

  lines.push([board[0][0], board[1][1], board[2][2]]);
  lines.push([board[0][2], board[1][1], board[2][0]]);

  for (const line of lines) {
    if (line.every(cell => cell === "X")) return "X";
    if (line.every(cell => cell === "O")) return "O";
  }

  const isFull = board.flat().every(cell => cell !== null);

  return isFull ? "Tie" : "In Progress";
}