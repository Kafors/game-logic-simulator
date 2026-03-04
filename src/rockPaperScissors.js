/**
 * Determines winner of Rock Paper Scissors game
 * @param {"rock"|"paper"|"scissors"} player1 
 * @param {"rock"|"paper"|"scissors"} player2 
 * @returns {"Player 1"|"Player 2"|"Tie"}
 */
export function rockPaperScissors(player1, player2) {
  const validMoves = ["rock", "paper", "scissors"];

  if (!validMoves.includes(player1) || !validMoves.includes(player2)) {
    throw new Error("Invalid move");
  }

  if (player1 === player2) return "Tie";

  const rules = {
    rock: "scissors",
    scissors: "paper",
    paper: "rock"
  };

  return rules[player1] === player2 ? "Player 1" : "Player 2";
}