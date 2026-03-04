import { rockPaperScissors } from "./src/rockPaperScissors.js";
import { checkTicTacToeWinner } from "./src/ticTacToe.js";
import { classifyPokerHand } from "./src/pokerClassifier.js";
import { rollDice } from "./src/diceRoll.js";
import { validateChessMove } from "./src/chessValidator.js";

/**
 * Simple test helper
 */
function assertEqual(actual, expected, testName) {
  if (actual === expected) {
    console.log(` ${testName}`);
  } else {
    console.error(` ${testName}`);
    console.error("   Expected:", expected);
    console.error("   Got:", actual);
  }
}

function assertTrue(condition, testName) {
  if (condition) {
    console.log(` ${testName}`);
  } else {
    console.error(` ${testName}`);
  }
}

console.log("===== ROCK PAPER SCISSORS =====");

assertEqual(
  rockPaperScissors("rock", "scissors"),
  "Player 1",
  "Rock beats scissors"
);

assertEqual(
  rockPaperScissors("rock", "rock"),
  "Tie",
  "Same move is tie"
);

console.log("\n===== TIC TAC TOE =====");

const boardWin = [
  ["X", "X", "X"],
  ["O", null, "O"],
  [null, null, null],
];

assertEqual(
  checkTicTacToeWinner(boardWin),
  "X",
  "Row win for X"
);

const boardTie = [
  ["X","O","X"],
  ["X","O","O"],
  ["O","X","X"]
];

assertEqual(
  checkTicTacToeWinner(boardTie),
  "Tie",
  "Full board tie"
);

console.log("\n===== POKER HAND =====");

const royalFlush = [
  { rank: "10", suit: "hearts" },
  { rank: "J", suit: "hearts" },
  { rank: "Q", suit: "hearts" },
  { rank: "K", suit: "hearts" },
  { rank: "A", suit: "hearts" },
];

assertEqual(
  classifyPokerHand(royalFlush),
  "Royal Flush",
  "Royal Flush detected"
);

console.log("\n===== DICE ROLL =====");

const dice = rollDice("3d6");

assertTrue(
  dice.rolls.length === 3,
  "Correct number of dice rolls"
);

assertTrue(
  dice.total >= 3 && dice.total <= 18,
  "Dice total in valid range"
);

console.log("\n===== CHESS VALIDATOR =====");

assertTrue(
  validateChessMove("rook", "a1", "a8"),
  "Rook vertical move valid"
);

assertTrue(
  !validateChessMove("bishop", "a1", "a2"),
  "Invalid bishop move detected"
);

console.log("\n===== ALL TESTS COMPLETED =====");